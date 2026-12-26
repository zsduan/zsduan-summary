// Fetch 请求封装：统一处理参数、Electron 会话令牌、超时、重试和响应解析。

export type RequestResponseType = "auto" | "json" | "text" | "blob" | "arrayBuffer" | "response";

export type RequestQueryValue = string | number | boolean | null | undefined;

export interface RequestRetryOptions {
  /** 首次请求失败后的最大重试次数。 */
  count?: number;
  /** 两次请求之间的基础等待时间，单位为毫秒。 */
  delay?: number;
  /** 自定义是否重试；未提供时仅重试幂等请求的网络错误、超时及常见临时状态码。 */
  when?: (error: unknown, attempt: number) => boolean;
}

export interface RequestOptions<T = unknown> extends Omit<RequestInit, "body" | "headers" | "method" | "signal"> {
  method?: string;
  headers?: HeadersInit;
  params?: Record<string, RequestQueryValue | RequestQueryValue[]>;
  data?: unknown;
  body?: BodyInit | null;
  responseType?: RequestResponseType;
  timeout?: number;
  retry?: number | RequestRetryOptions;
  signal?: AbortSignal;
  /** 是否自动携带 preload 提供的 Electron 内部会话令牌，默认开启。 */
  sessionToken?: boolean;
  /** 自定义可接受的 HTTP 状态码。 */
  validateStatus?: (status: number) => boolean;
  /** 请求成功且响应完成解析后调用，res 会自动推导为本次请求的响应类型。 */
  success?: (res: T) => void;
  /** 请求在重试结束后仍失败时调用，err 为包含状态码和响应数据的统一错误。 */
  fail?: (err: RequestError) => void;
}

/** 使用单个配置对象发起请求时的参数，url 为必填项。 */
export interface RequestConfig<T = unknown> extends RequestOptions<T> {
  url: string | URL;
}

interface RequestErrorOptions {
  status?: number;
  data?: unknown;
  url?: string;
  code?: string;
  cause?: unknown;
}

/**
 * HTTP 请求失败时抛出的统一错误，保留状态码和后端响应，便于页面展示准确原因。
 */
export class RequestError extends Error {
  readonly status?: number;
  readonly data?: unknown;
  readonly url?: string;
  readonly code?: string;
  override readonly cause?: unknown;

  constructor(message: string, options: RequestErrorOptions = {}) {
    super(message);
    this.name = "RequestError";
    this.status = options.status;
    this.data = options.data;
    this.url = options.url;
    this.code = options.code;
    this.cause = options.cause;
  }
}

const IDEMPOTENT_METHODS = new Set(["GET", "HEAD", "OPTIONS", "PUT", "DELETE"]);
const RETRYABLE_STATUS = new Set([408, 425, 429, 500, 502, 503, 504]);

/** 保留为兼容入口；通用浏览器请求不读取宿主应用令牌。 */
export function getSessionToken(): string {
  return "";
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function appendQuery(url: URL, source: Record<string, unknown> | undefined): void {
  Object.entries(source || {}).forEach(([key, rawValue]) => {
    const values = Array.isArray(rawValue) ? rawValue : [rawValue];
    values.forEach(value => {
      if (value === null || value === undefined) return;
      if (["string", "number", "boolean"].includes(typeof value)) {
        url.searchParams.append(key, String(value));
      }
    });
  });
}

/**
 * 将相对地址、params 及对象形式的 data 合并成可直接请求的 URL。
 * data 仅提取字符串、数字、布尔值及其数组，FormData、Blob 等其他类型不会拼接。
 */
export function createRequestUrl(
  input: string | URL,
  params?: RequestOptions["params"],
  data?: unknown,
): string {
  const url = input instanceof URL ? new URL(input) : new URL(input, window.location.href);
  appendQuery(url, params);
  if (isPlainObject(data)) appendQuery(url, data);
  return url.toString();
}

/**
 * 尝试从常见后端错误结构中提取可读消息。
 */
function errorMessage(data: unknown, fallback: string): string {
  if (typeof data === "string" && data.trim()) return data.trim();
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    for (const key of ["message", "msg", "error"]) {
      if (typeof record[key] === "string" && record[key]) return record[key];
    }
  }
  return fallback;
}

/** 根据响应类型读取响应体；auto 会依据 Content-Type 自动选择 JSON 或文本。 */
async function parseResponse(response: Response, responseType: RequestResponseType): Promise<unknown> {
  if (responseType === "response") return response;
  if (response.status === 204 || response.status === 205) return undefined;
  if (responseType === "blob") return response.blob();
  if (responseType === "arrayBuffer") return response.arrayBuffer();
  if (responseType === "text") return response.text();
  if (responseType === "json") return response.json();

  const contentType = response.headers.get("content-type")?.toLowerCase() || "";
  if (contentType.includes("application/json") || contentType.includes("+json")) return response.json();
  return response.text();
}

async function parseErrorResponse(response: Response): Promise<unknown> {
  try {
    return await parseResponse(response, "auto");
  } catch {
    return undefined;
  }
}

function retryOptions(value: RequestOptions["retry"]): Required<Pick<RequestRetryOptions, "count" | "delay">> & Pick<RequestRetryOptions, "when"> {
  if (typeof value === "number") return { count: Math.max(0, Math.floor(value)), delay: 350 };
  return {
    count: Math.max(0, Math.floor(value?.count || 0)),
    delay: Math.max(0, value?.delay ?? 350),
    when: value?.when,
  };
}

function isRetryable(error: unknown, method: string): boolean {
  if (!IDEMPOTENT_METHODS.has(method)) return false;
  if (error instanceof RequestError) {
    if (error.code === "REQUEST_ABORTED") return false;
    if (error.code === "REQUEST_TIMEOUT" || error.code === "NETWORK_ERROR") return true;
    return typeof error.status === "number" && RETRYABLE_STATUS.has(error.status);
  }
  return error instanceof TypeError;
}

function wait(milliseconds: number): Promise<void> {
  return new Promise(resolve => window.setTimeout(resolve, milliseconds));
}

function makeAbortError(url: string, cause?: unknown): RequestError {
  const error = new RequestError("请求已取消", { url, code: "REQUEST_ABORTED", cause });
  error.name = "AbortError";
  return error;
}

async function execute<T>(url: string, options: RequestOptions<T>, method: string): Promise<T> {
  const controller = new AbortController();
  const timeout = Math.max(0, Number(options.timeout) || 0);
  let timedOut = false;
  let timer = 0;

  const abortFromCaller = () => controller.abort(options.signal?.reason);
  if (options.signal?.aborted) throw makeAbortError(url, options.signal.reason);
  options.signal?.addEventListener("abort", abortFromCaller, { once: true });
  if (timeout > 0) {
    timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeout);
  }

  const headers = new Headers(options.headers);
  const sameOrigin = new URL(url).origin === window.location.origin;
  if (sameOrigin && options.sessionToken !== false && !headers.has("X-Video-Session-Token")) {
    const token = getSessionToken();
    if (token) headers.set("X-Video-Session-Token", token);
  }

  let body = options.body;
  if (options.data !== undefined && method !== "GET" && method !== "HEAD") {
    if (options.data instanceof FormData || options.data instanceof URLSearchParams || options.data instanceof Blob || typeof options.data === "string") {
      body = options.data;
    } else {
      body = JSON.stringify(options.data);
      if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
    }
  }

  const {
    params: _params,
    data: _data,
    responseType = "auto",
    timeout: _timeout,
    retry: _retry,
    sessionToken: _sessionToken,
    validateStatus,
    signal: _signal,
    success: _success,
    fail: _fail,
    ...fetchOptions
  } = options;

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      method,
      headers,
      body: method === "GET" || method === "HEAD" ? undefined : body,
      signal: controller.signal,
    });
    const accepted = validateStatus ? validateStatus(response.status) : response.ok;
    if (!accepted) {
      const data = await parseErrorResponse(response);
      throw new RequestError(errorMessage(data, `请求失败（${response.status}）`), {
        status: response.status,
        data,
        url,
        code: "HTTP_ERROR",
      });
    }
    return await parseResponse(response, responseType) as T;
  } catch (cause) {
    if (timedOut) {
      throw new RequestError(`请求超时（${timeout}ms）`, { url, code: "REQUEST_TIMEOUT", cause });
    }
    if (options.signal?.aborted) throw makeAbortError(url, cause);
    if (cause instanceof RequestError) throw cause;
    throw new RequestError(cause instanceof Error ? cause.message : "网络请求失败", {
      url,
      code: "NETWORK_ERROR",
      cause,
    });
  } finally {
    if (timer) window.clearTimeout(timer);
    options.signal?.removeEventListener("abort", abortFromCaller);
  }
}

function normalizeRequestError(error: unknown): RequestError {
  if (error instanceof RequestError) return error;
  return new RequestError(error instanceof Error ? error.message : String(error), {
    code: "REQUEST_ERROR",
    cause: error,
  });
}

export function fetchRequest<T = unknown>(config: RequestConfig<T>): Promise<T>;
export function fetchRequest<T = unknown>(input: string | URL, options?: RequestOptions<T>): Promise<T>;
/**
 * 发送 HTTP 请求。既支持 request(url, options)，也支持 request({ url, ...options })。
 * 默认只处理 HTTP 层错误，业务 code 仍由调用页面按各自协议判断。
 *
 * @example
 * request<ApiResult>({
 *   url: "/api/example",
 *   method: "POST",
 *   data: { name: "示例" },
 *   success: res => console.log(res),
 *   fail: err => console.error(err.status, err.message),
 * });
 */
export async function fetchRequest<T = unknown>(
  inputOrConfig: string | URL | RequestConfig<T>,
  requestOptions: RequestOptions<T> = {},
): Promise<T> {
  const objectStyle = isPlainObject(inputOrConfig) && "url" in inputOrConfig;
  const input = objectStyle ? (inputOrConfig as RequestConfig<T>).url : inputOrConfig as string | URL;
  const options: RequestOptions<T> = objectStyle
    ? (() => {
        const { url: _url, ...rest } = inputOrConfig as RequestConfig<T>;
        return rest;
      })()
    : requestOptions;
  const method = (options.method || "GET").toUpperCase();
  // GET/HEAD 没有请求正文，误写在 data 中的普通对象按查询参数处理，避免数据静默丢失。
  const url = createRequestUrl(input, options.params, method === "GET" || method === "HEAD" ? options.data : undefined);
  const retry = retryOptions(options.retry);

  let response: T;
  try {
    for (let attempt = 0; ; attempt += 1) {
      try {
        response = await execute<T>(url, options, method);
        break;
      } catch (error) {
        const retryAllowed = retry.when ? retry.when(error, attempt + 1) : isRetryable(error, method);
        if (attempt >= retry.count || !retryAllowed) throw error;
        await wait(retry.delay * Math.max(1, 2 ** attempt));
      }
    }
  } catch (error) {
    const requestError = normalizeRequestError(error);
    options.fail?.(requestError);
    throw requestError;
  }

  // 回调属于调用方逻辑，不纳入请求重试，也不会被误判为网络请求失败。
  options.success?.(response);
  return response;
}

export interface RequestClient {
  <T = unknown>(config: RequestConfig<T>): Promise<T>;
  <T = unknown>(url: string | URL, options?: RequestOptions<T>): Promise<T>;
  get<T = unknown>(url: string | URL, options?: RequestOptions<T>): Promise<T>;
  post<T = unknown>(url: string | URL, data?: unknown, options?: RequestOptions<T>): Promise<T>;
  put<T = unknown>(url: string | URL, data?: unknown, options?: RequestOptions<T>): Promise<T>;
  patch<T = unknown>(url: string | URL, data?: unknown, options?: RequestOptions<T>): Promise<T>;
  delete<T = unknown>(url: string | URL, options?: RequestOptions<T>): Promise<T>;
  all<T>(tasks: Array<() => Promise<T>>, concurrency?: number): Promise<T[]>;
}

const request = fetchRequest as RequestClient;

request.get = (url, options = {}) => fetchRequest(url, { ...options, method: "GET" });
request.post = (url, data, options = {}) => fetchRequest(url, { ...options, method: "POST", data });
request.put = (url, data, options = {}) => fetchRequest(url, { ...options, method: "PUT", data });
request.patch = (url, data, options = {}) => fetchRequest(url, { ...options, method: "PATCH", data });
request.delete = (url, options = {}) => fetchRequest(url, { ...options, method: "DELETE" });

/** 按指定并发数执行一组延迟请求，结果顺序与任务顺序保持一致。 */
request.all = async <T>(tasks: Array<() => Promise<T>>, concurrency = tasks.length || 1): Promise<T[]> => {
  const results = new Array<T>(tasks.length);
  const workerCount = Math.max(1, Math.min(tasks.length || 1, Math.floor(concurrency) || 1));
  let cursor = 0;
  await Promise.all(Array.from({ length: workerCount }, async () => {
    while (cursor < tasks.length) {
      const index = cursor++;
      results[index] = await tasks[index]();
    }
  }));
  return results;
};

export default request;
