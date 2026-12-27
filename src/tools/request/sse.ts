// SSE 请求封装：统一构造 EventSource 地址和消息解析。
import { createRequestUrl, type RequestQueryValue } from './fetch'

export interface SseOptions<T = string> {
  url: string | URL
  params?: Record<string, RequestQueryValue | RequestQueryValue[]>
  withCredentials?: boolean
  parse?: 'json' | 'text'
  events?: string[]
  onOpen?: (event: Event, source: SseClient<T>) => void
  onMessage?: (data: T, event: MessageEvent, source: SseClient<T>) => void
  onError?: (event: Event, source: SseClient<T>) => void
  onParseError?: (error: unknown, event: MessageEvent, source: SseClient<T>) => void
}

/** EventSource 控制器，close 会真正关闭底层连接且不会覆盖原生方法。 */
export class SseClient<T = string> {
  private source: EventSource | null = null
  private readonly eventListeners = new Map<string, EventListener>()

  constructor(private readonly options: SseOptions<T>) {}

  get eventSource(): EventSource | null {
    return this.source
  }
  get readyState(): number {
    return this.source?.readyState ?? EventSource.CLOSED
  }

  /** 创建 SSE 连接；EventSource 自身负责网络中断后的标准重连。 */
  connect(): this {
    if (this.source && this.source.readyState !== EventSource.CLOSED) return this
    if (this.source) this.close()
    const params = { ...(this.options.params || {}) }
    const source = new EventSource(createRequestUrl(this.options.url, params), {
      withCredentials: this.options.withCredentials ?? true,
    })
    this.source = source
    source.onopen = (event) => this.options.onOpen?.(event, this)
    source.onerror = (event) => this.options.onError?.(event, this)
    source.onmessage = (event) => this.handleMessage(event)
    for (const eventName of new Set(this.options.events)) {
      if (!eventName || eventName === 'message') continue
      const listener: EventListener = (event) => this.handleMessage(event as MessageEvent)
      this.eventListeners.set(eventName, listener)
      source.addEventListener(eventName, listener)
    }
    return this
  }

  /** 关闭连接并清理自定义事件监听。 */
  close(): void {
    const source = this.source
    this.source = null
    if (!source) return
    this.eventListeners.forEach((listener, eventName) => source.removeEventListener(eventName, listener))
    this.eventListeners.clear()
    source.onopen = source.onerror = source.onmessage = null
    source.close()
  }

  private handleMessage(event: MessageEvent): void {
    let data: unknown
    try {
      data = this.options.parse === 'json' ? JSON.parse(String(event.data)) : String(event.data)
    } catch (error) {
      this.options.onParseError?.(error, event, this)
      return
    }
    this.options.onMessage?.(data as T, event, this)
  }
}

/** 创建并立即连接一个 SSE 客户端。 */
export function createSse<T = string>(options: SseOptions<T>): SseClient<T> {
  return new SseClient(options).connect()
}
