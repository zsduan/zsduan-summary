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

返回 `Promise<HubConnection>`。连接成功时返回可调用 `start()`、`stop()`、`invoke()`、`send()` 等方法的 HubConnection 实例。
