# 请求相关工具

请求工具统一放在这个菜单下，包含基于浏览器原生 Fetch 的 HTTP 请求、WebSocket 和 Server-Sent Events（SSE）。以下示例代码直接展开，可复制后配置自己的服务地址。

## HTTP 请求 Fetch

Fetch 封装支持查询参数、JSON 请求体、超时、取消、重试以及多种响应格式。

```ts
import request, { fetchRequest } from 'dzs-ui/tools/request'

// 原版支持的单个配置对象写法
const result = await fetchRequest({
  url: '/api/users',
  method: 'GET',
  params: { page: 1 },
  success: response => console.log('请求成功', response),
  fail: error => console.error('请求失败', error.status, error.message),
})

// 也支持 URL 与配置分开传入
const users = await request.get('/api/users', { params: { page: 1 } })
const saved = await request.post('/api/users', { name: '小明' })
const file = await fetchRequest('/api/export', { responseType: 'blob' })
```

### 参数

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| url | 相对地址或完整 URL | 必填 |
| method | HTTP 方法 | `GET`、`HEAD`、`POST`、`PUT`、`PATCH`、`DELETE` 等；默认 `GET` |
| headers | 请求头 | — |
| params | URL 查询参数 | — |
| data | 请求数据；GET/HEAD 普通对象会加入查询参数 | — |
| responseType | 响应解析方式 | `auto`、`json`、`text`、`blob`、`arrayBuffer`、`response`；默认 `auto` |
| timeout | 超时时间，毫秒；0 表示不设超时 | 0 |
| retry | 最大重试次数或重试配置 | 0 |
| signal | 取消请求的 AbortSignal | — |
| validateStatus | 自定义 HTTP 状态成功判断 | 默认使用 Response.ok |
| success | 请求成功且响应解析完成后调用：`(response: T) => void` | — |
| fail | 请求失败且重试结束后调用：`(error: RequestError) => void` | — |

### 返回值

返回 `Promise<T>`。成功时先调用 success，再 resolve 响应；失败时调用 fail 后 reject `RequestError`。`responseType` 为 json/text/blob/arrayBuffer/response 时，T 为对应解析类型；auto 按 Content-Type 返回 JSON 或文本。`RequestError` 包含 status、data、url 和 code。

### success 和 fail 回调

两个回调都写在配置对象中；`request({ url, ... })` 与 `fetchRequest({ url, ... })` 支持相同配置。

```ts
import { fetchRequest } from 'dzs-ui/tools/request'

try {
  await fetchRequest<{ id: number; name: string }>({
    url: '/api/users',
    method: 'POST',
    data: { name: '小明' },
    success(response) {
      console.log('成功结果', response.id, response.name)
    },
    fail(error) {
      console.error('失败原因', error.message)
      console.error('HTTP 状态码', error.status)
      console.error('服务端返回', error.data)
    },
  })
} catch {
  // fail 已处理错误提示，这里接住仍会 reject 的 Promise。
}
```

| 回调参数 | 数据类型 | 说明 |
| --- | --- | --- |
| success(response) | `T` | 根据 responseType 解析后的响应数据，与 Promise 成功结果相同 |
| fail(error) | `RequestError` | 重试结束后的最终错误 |
| error.message | `string` | 错误描述 |
| error.status | `number \| undefined` | HTTP 状态码；网络错误、取消或超时可能没有状态码 |
| error.data | `unknown` | 服务端错误响应数据 |
| error.url | `string \| undefined` | 失败的请求地址 |
| error.code | `string \| undefined` | 如 HTTP_ERROR、NETWORK_ERROR、REQUEST_TIMEOUT、REQUEST_ABORTED |

默认只判断 HTTP 请求是否成功；响应 JSON 中的业务状态码由调用方处理。success 在解析成功后调用一次，fail 在最终失败后调用一次。配置 fail 不会吞掉 Promise 拒绝，使用 await 时仍需 catch。

## WebSocket

创建连接后可收发消息；连接断开时可配置重连和应用层心跳。

```ts
import { createSocket } from 'dzs-ui/tools/request'

const socket = createSocket({
  url: 'wss://api.example.com/ws',
  parse: 'json',
  reconnect: { enabled: true, maxAttempts: 5 },
  heartbeat: false,
  onMessage: data => console.log('收到消息', data),
})

socket.send({ type: 'ping' })
// 页面卸载或不再使用时
socket.close()
```

### 参数

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| url | WebSocket 地址 | 必填；`ws:` 或 `wss:` |
| protocols | WebSocket 子协议 | 字符串或字符串数组 |
| query | URL 查询参数 | — |
| includeSession | 是否附加宿主会话信息 | `true`、`false`；默认 true |
| reconnect | 断线重连 | `false`、`true` 或 `{ enabled, delay, maxDelay, maxAttempts }`；默认 false |
| heartbeat | 应用层心跳 | `false`、`true` 或 `{ enabled, interval, timeout }`；默认 true |
| parse | 消息解析方式 | `json`、`text`、`raw`；默认 `json` |
| onOpen / onMessage / onError / onClose | 连接生命周期回调 | — |
| onParseError | 消息解析失败回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| createSocket(options) | `SocketClient<T>` | 创建并立即连接的客户端 |
| socket | `WebSocket \| null` | 当前原生连接 |
| readyState | `number` | WebSocket 原生连接状态 |
| isConnecting / isOpen | `boolean` | 连接中 / 已连接状态 |
| send(data) | `boolean` | 连接开启且发送成功时为 true |
| close(code?, reason?) | `void` | 主动关闭并清理重连、心跳任务 |

## Server-Sent Events（SSE）

SSE 用于接收服务器推送的事件。浏览器 EventSource 会自动尝试重连；调用 close 可结束连接。

```ts
import { createSse } from 'dzs-ui/tools/request'

const events = createSse({
  url: '/api/events',
  params: { channel: 'updates' },
  parse: 'json',
  events: ['update'],
  onMessage: data => console.log('收到事件', data),
})

events.close()
```

### 参数

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| url | SSE 地址 | 必填 |
| params | URL 查询参数 | — |
| includeSession | 是否附加宿主会话信息 | `true`、`false`；默认 true |
| withCredentials | 是否携带凭据 | `true`、`false`；默认 true |
| parse | 消息解析方式 | `text`、`json`；默认 `text` |
| events | 需要监听的自定义事件名称数组 | 空数组 |
| onOpen / onMessage / onError | 连接和消息回调 | — |
| onParseError | JSON 解析失败回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| createSse(options) | `SseClient<T>` | 创建并立即连接的客户端 |
| eventSource | `EventSource \| null` | 原生 EventSource 实例 |
| readyState | `number` | EventSource 原生连接状态 |
| close() | `void` | 移除自定义事件监听并关闭连接 |

## 导入

```ts
import request, { fetchRequest, createSocket, createSse } from 'dzs-ui/tools/request'
```
