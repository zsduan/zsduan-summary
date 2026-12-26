import { HubConnectionBuilder, LogLevel, type HubConnection, type IHttpConnectionOptions } from '@microsoft/signalr'

export interface SignalROptions {
  url: string
  connectionOptions?: IHttpConnectionOptions
  automaticReconnect?: boolean
  success?: (connection: HubConnection) => void
  fail?: (error: Error) => void
  onClose?: (error?: Error) => void
  onReconnecting?: (error?: Error) => void
  onReconnected?: (connectionId?: string) => void
}

/** 建立并启动 SignalR Hub 连接。由调用方保管并在离开页面时关闭连接。 */
export async function connectSignalR(options: SignalROptions): Promise<HubConnection> {
  if (!options?.url) throw new TypeError('url 必填')
  const builder = new HubConnectionBuilder()
    .withUrl(options.url, options.connectionOptions ?? {})
    .configureLogging(LogLevel.Error)
  if (options.automaticReconnect !== false) builder.withAutomaticReconnect()
  const connection = builder.build()
  connection.onclose(error => options.onClose?.(error))
  connection.onreconnecting(error => options.onReconnecting?.(error))
  connection.onreconnected(id => options.onReconnected?.(id))
  try {
    await connection.start()
    options.success?.(connection)
    return connection
  } catch (error) {
    const reason = error instanceof Error ? error : new Error(String(error))
    options.fail?.(reason)
    throw reason
  }
}

/** 旧名称兼容别名。 */
export const signalRcoont = connectSignalR
export async function stopSignalR(connection: HubConnection): Promise<void> { await connection.stop() }
export default connectSignalR
