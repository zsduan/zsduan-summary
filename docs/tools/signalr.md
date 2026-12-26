# SignalR 连接

基于 `@microsoft/signalr` 连接 .NET Hub，提供自动重连和生命周期回调。

```ts
import { connectSignalR } from 'dzs-ui/tools/signalr'

const hub = await connectSignalR({
  url: 'https://api.example.com/hub',
  automaticReconnect: true,
  onReconnecting: error => console.warn(error),
})
await hub.stop()
```

## 参数

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| url | SignalR Hub 地址 | 必填 |
| connectionOptions | HTTP 连接配置，如凭据和请求头 | 空配置 |
| automaticReconnect | 是否启用官方自动重连策略 | `true`、`false`；默认 true |
| success | 连接建立后的回调 | — |
| fail | 初次连接失败回调 | — |
| onClose | 连接关闭回调 | — |
| onReconnecting | 开始重连回调 | — |
| onReconnected | 重连成功回调 | — |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| connectSignalR(options) | `Promise<HubConnection>` | 成功时兑现为已启动的 Hub 连接实例；初次连接失败时以 `Error` 拒绝 |
| stopSignalR(connection) | `Promise<void>` | 停止指定连接；完成时无返回数据 |

### 返回连接实例的常用属性与方法

success 回调也接收同一个 `HubConnection` 实例。

| 名称 | 数据类型 | 中文含义与说明 |
| --- | --- | --- |
| state | `HubConnectionState` | 连接状态：`Disconnected` 已断开、`Connecting` 连接中、`Connected` 已连接、`Disconnecting` 断开中、`Reconnecting` 重连中 |
| connectionId | `string \| null` | 服务端分配的连接标识；未连接或协商未提供标识时为 `null` |
| start() | `Promise<void>` | 启动连接；完成时无返回数据，已连接实例不必重复启动 |
| stop() | `Promise<void>` | 停止连接；完成时无返回数据 |
| `invoke<T>(methodName, ...args)` | `Promise<T>` | 调用服务端 Hub 方法并等待其返回结果，`T` 为业务结果类型 |
| send(methodName, ...args) | `Promise<void>` | 发送方法调用，等待发送完成，不等待服务端返回业务结果 |
| on(methodName, handler) | `void` | 注册服务端消息处理函数，无返回值 |
| off(methodName, handler?) | `void` | 移除指定处理函数；省略 handler 时移除该方法的所有处理函数，无返回值 |
