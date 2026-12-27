// WebSocket 封装：为每项业务维护独立连接，并统一处理地址和可控重连。
import { createRequestUrl, type RequestQueryValue } from './fetch'

export interface SocketReconnectOptions {
  enabled?: boolean
  delay?: number
  maxDelay?: number
  maxAttempts?: number
}

export interface SocketHeartbeatOptions {
  enabled?: boolean
  /** 两次心跳之间的间隔，默认 30000ms。 */
  interval?: number
  /** 心跳发出后等待服务端确认的时间，默认 10000ms。 */
  timeout?: number
}

export interface SocketOptions<T = unknown> {
  url: string | URL
  protocols?: string | string[]
  query?: Record<string, RequestQueryValue | RequestQueryValue[]>
  reconnect?: boolean | SocketReconnectOptions
  /** 应用层心跳默认开启；传 false 可针对外部、不支持该协议的服务关闭。 */
  heartbeat?: boolean | SocketHeartbeatOptions
  parse?: 'json' | 'text' | 'raw'
  onOpen?: (event: Event, socket: SocketClient<T>) => void
  onMessage?: (data: T, event: MessageEvent, socket: SocketClient<T>) => void
  onError?: (event: Event, socket: SocketClient<T>) => void
  onClose?: (event: CloseEvent, socket: SocketClient<T>) => void
  onParseError?: (error: unknown, event: MessageEvent, socket: SocketClient<T>) => void
}

function socketUrl<T>(options: SocketOptions<T>): string {
  const url = new URL(createRequestUrl(options.url, options.query))
  if (url.protocol === 'https:') url.protocol = 'wss:'
  else if (url.protocol === 'http:') url.protocol = 'ws:'
  else if (url.protocol !== 'ws:' && url.protocol !== 'wss:') throw new TypeError('不支持的 WebSocket 协议')
  return url.toString()
}

function reconnectOptions(value: SocketOptions['reconnect']): Required<SocketReconnectOptions> {
  if (value === true) return { enabled: true, delay: 2000, maxDelay: 15000, maxAttempts: Number.POSITIVE_INFINITY }
  if (!value) return { enabled: false, delay: 2000, maxDelay: 15000, maxAttempts: 0 }
  return {
    enabled: value.enabled !== false,
    delay: Math.max(0, value.delay ?? 2000),
    maxDelay: Math.max(value.delay ?? 2000, value.maxDelay ?? 15000),
    maxAttempts: value.maxAttempts == null ? Number.POSITIVE_INFINITY : Math.max(0, value.maxAttempts),
  }
}

const HEARTBEAT_TYPE = 'dzs:heartbeat'
const HEARTBEAT_ACK_TYPE = 'dzs:heartbeat-ack'

function heartbeatOptions(value: SocketOptions['heartbeat']): Required<SocketHeartbeatOptions> {
  if (value === false) return { enabled: false, interval: 30000, timeout: 10000 }
  if (value === true || value === undefined) return { enabled: true, interval: 30000, timeout: 10000 }
  return {
    enabled: value.enabled !== false,
    interval: Math.max(5000, value.interval ?? 30000),
    timeout: Math.max(1000, value.timeout ?? 10000),
  }
}

/** 独立的 WebSocket 控制器；主动关闭后不会偷偷重连。 */
export class SocketClient<T = unknown> {
  private connection: WebSocket | null = null
  private reconnectTimer = 0
  private heartbeatTimer = 0
  private heartbeatTimeoutTimer = 0
  private heartbeatId = 0
  private reconnectAttempts = 0
  private closedManually = false
  private readonly reconnectConfig: Required<SocketReconnectOptions>
  private readonly heartbeatConfig: Required<SocketHeartbeatOptions>

  constructor(private readonly options: SocketOptions<T>) {
    this.reconnectConfig = reconnectOptions(options.reconnect)
    this.heartbeatConfig = heartbeatOptions(options.heartbeat)
  }

  get socket(): WebSocket | null {
    return this.connection
  }
  get readyState(): number {
    return this.connection?.readyState ?? WebSocket.CLOSED
  }
  get isConnecting(): boolean {
    return this.readyState === WebSocket.CONNECTING
  }
  get isOpen(): boolean {
    return this.readyState === WebSocket.OPEN
  }

  /** 创建连接；如果已经处于连接中或已连接状态则不重复创建。 */
  connect(): this {
    if (
      this.connection &&
      (this.connection.readyState === WebSocket.CONNECTING || this.connection.readyState === WebSocket.OPEN)
    )
      return this
    this.closedManually = false
    window.clearTimeout(this.reconnectTimer)
    const current = new WebSocket(socketUrl(this.options), this.options.protocols)
    this.connection = current
    current.onopen = (event) => {
      if (this.connection !== current) return
      this.reconnectAttempts = 0
      this.options.onOpen?.(event, this)
      this.scheduleHeartbeat(current)
    }
    current.onmessage = (event) => {
      if (this.connection !== current) return
      const mode = this.options.parse ?? 'json'
      const raw = event.data
      let parsed: unknown
      if (mode === 'json' || (this.heartbeatConfig.enabled && typeof raw === 'string' && /^\s*\{/.test(raw))) {
        try {
          parsed = JSON.parse(String(raw))
        } catch (error) {
          if (mode === 'json') {
            this.options.onParseError?.(error, event, this)
            return
          }
        }
        if (this.heartbeatConfig.enabled && this.handleHeartbeatAck(parsed, current)) return
      }
      const data = mode === 'json' ? parsed : mode === 'text' ? String(raw) : raw
      this.options.onMessage?.(data as T, event, this)
    }
    current.onerror = (event) => {
      if (this.connection === current) this.options.onError?.(event, this)
    }
    current.onclose = (event) => {
      if (this.connection !== current) return
      this.stopHeartbeat()
      this.connection = null
      this.options.onClose?.(event, this)
      this.scheduleReconnect()
    }
    return this
  }

  /** 发送字符串、二进制数据或可序列化对象；连接未打开时返回 false。 */
  send(data: unknown): boolean {
    if (!this.connection || this.connection.readyState !== WebSocket.OPEN) return false
    if (typeof data === 'string' || data instanceof Blob || data instanceof ArrayBuffer) {
      this.connection.send(data)
    } else if (ArrayBuffer.isView(data)) {
      // ArrayBufferView 也可能由 SharedArrayBuffer 支撑，而浏览器 WebSocket 只接受 BufferSource。
      // 复制为明确的 ArrayBuffer，既兼容 TypedArray/DataView，也避免依赖宽泛的类型断言。
      const bytes = new Uint8Array(data.byteLength)
      bytes.set(new Uint8Array(data.buffer, data.byteOffset, data.byteLength))
      this.connection.send(bytes.buffer)
    } else {
      this.connection.send(JSON.stringify(data))
    }
    return true
  }

  /** 主动关闭连接并清除重连任务。 */
  close(code?: number, reason?: string): void {
    this.closedManually = true
    window.clearTimeout(this.reconnectTimer)
    this.reconnectTimer = 0
    this.stopHeartbeat()
    const current = this.connection
    this.connection = null
    if (current && current.readyState < WebSocket.CLOSING) current.close(code, reason)
  }

  private scheduleReconnect(): void {
    if (
      this.closedManually ||
      !this.reconnectConfig.enabled ||
      this.reconnectAttempts >= this.reconnectConfig.maxAttempts
    )
      return
    const delay = Math.min(
      this.reconnectConfig.maxDelay,
      this.reconnectConfig.delay * Math.max(1, 2 ** this.reconnectAttempts),
    )
    this.reconnectAttempts += 1
    this.reconnectTimer = window.setTimeout(() => this.connect(), delay)
  }

  private scheduleHeartbeat(current: WebSocket): void {
    this.stopHeartbeat()
    if (!this.heartbeatConfig.enabled) return
    this.heartbeatTimer = window.setTimeout(() => this.sendHeartbeat(current), this.heartbeatConfig.interval)
  }

  private sendHeartbeat(current: WebSocket): void {
    if (this.connection !== current || current.readyState !== WebSocket.OPEN) return
    const id = ++this.heartbeatId
    current.send(JSON.stringify({ type: HEARTBEAT_TYPE, id, timestamp: Date.now() }))
    this.heartbeatTimeoutTimer = window.setTimeout(() => {
      if (this.connection === current && this.heartbeatId === id) this.disconnectAfterHeartbeatTimeout(current)
    }, this.heartbeatConfig.timeout)
  }

  private handleHeartbeatAck(message: unknown, current: WebSocket): boolean {
    if (!message || typeof message !== 'object' || !('type' in message) || message.type !== HEARTBEAT_ACK_TYPE)
      return false
    if (!('id' in message) || message.id !== this.heartbeatId) return true
    window.clearTimeout(this.heartbeatTimeoutTimer)
    this.heartbeatTimeoutTimer = 0
    this.scheduleHeartbeat(current)
    return true
  }

  private disconnectAfterHeartbeatTimeout(current: WebSocket): void {
    if (this.connection !== current) return
    this.stopHeartbeat()
    this.connection = null
    current.onopen = null
    current.onmessage = null
    current.onerror = null
    current.onclose = null
    try {
      current.close(4000, 'heartbeat timeout')
    } catch {
      /* Connection is already unavailable. */
    }
    this.options.onClose?.(
      new CloseEvent('close', { code: 4000, reason: 'heartbeat timeout', wasClean: false }),
      this,
    )
    this.scheduleReconnect()
  }

  private stopHeartbeat(): void {
    window.clearTimeout(this.heartbeatTimer)
    window.clearTimeout(this.heartbeatTimeoutTimer)
    this.heartbeatTimer = 0
    this.heartbeatTimeoutTimer = 0
  }
}

/** 创建并立即连接一个独立 WebSocket 客户端。 */
export function createSocket<T = unknown>(options: SocketOptions<T>): SocketClient<T> {
  return new SocketClient(options).connect()
}
