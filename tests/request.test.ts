import { afterEach, expect, it, vi } from 'vitest'
import { createSocket, createSse, fetchRequest, createRequestUrl } from '../src/tools/request'

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it('JSON 解析错误保留状态码和原因且默认不重试', async () => {
  const request = vi.fn(async () => new Response('broken', { headers: { 'content-type': 'application/json' } }))
  const fail = vi.fn()
  vi.stubGlobal('fetch', request)
  await expect(fetchRequest('/bad', { retry: 2, fail })).rejects.toMatchObject({
    code: 'PARSE_ERROR',
    status: 200,
    cause: expect.any(Error),
  })
  expect(request).toHaveBeenCalledOnce()
  expect(fail).toHaveBeenCalledOnce()
})

it('HEAD 和允许的 304 响应无需解析 JSON，仍能取得原始 Response', async () => {
  const headers = { 'content-type': 'application/json' }
  const raw = new Response(null, { headers })
  const request = vi
    .fn()
    .mockResolvedValueOnce(raw)
    .mockResolvedValueOnce(raw)
    .mockResolvedValueOnce(new Response(null, { status: 304, headers }))
  vi.stubGlobal('fetch', request)
  await expect(fetchRequest('/meta', { method: 'HEAD' })).resolves.toBeUndefined()
  await expect(fetchRequest('/meta', { method: 'HEAD', responseType: 'response' })).resolves.toBe(raw)
  await expect(fetchRequest('/cache', { validateStatus: (status) => status === 304 })).resolves.toBeUndefined()
})

it('请求配置和校验回调异常不触发默认网络重试', async () => {
  const request = vi.fn(async () => new Response(null, { status: 503 }))
  vi.stubGlobal('fetch', request)
  const validateStatus = () => {
    throw new TypeError('无效配置')
  }
  await expect(fetchRequest('/meta', { validateStatus, retry: 2 })).rejects.toMatchObject({
    code: 'REQUEST_ERROR',
    status: 503,
  })
  const data: Record<string, unknown> = {}
  data.self = data
  await expect(fetchRequest('/meta', { method: 'PUT', data, retry: 2 })).rejects.toMatchObject({
    code: 'REQUEST_ERROR',
  })
  expect(request).toHaveBeenCalledOnce()
})

it('重试等待期间立即响应取消，清理定时器且不发出下次请求', async () => {
  vi.useFakeTimers()
  const request = vi.fn().mockRejectedValue(new TypeError('offline'))
  vi.stubGlobal('fetch', request)
  const controller = new AbortController()
  const fail = vi.fn()
  const response = fetchRequest('/slow', { signal: controller.signal, retry: { count: 2, delay: 60000 }, fail })
  await vi.advanceTimersByTimeAsync(0)
  expect(vi.getTimerCount()).toBe(1)
  controller.abort()
  await expect(response).rejects.toMatchObject({ code: 'REQUEST_ABORTED' })
  expect(vi.getTimerCount()).toBe(0)
  expect(request).toHaveBeenCalledOnce()
  expect(fail).toHaveBeenCalledOnce()
})

it('没有浏览器地址时支持绝对 URL 和显式指定 baseURL 的相对地址', async () => {
  vi.stubGlobal('location', undefined)
  const base = 'https://example.test/api/'
  expect(createRequestUrl(base, { page: 2 })).toBe(base + '?page=2')
  expect(createRequestUrl('users', undefined, { id: 3 }, base)).toBe(base + 'users?id=3')
  const request = vi.fn(async () => new Response('ok'))
  vi.stubGlobal('fetch', request)
  await expect(fetchRequest('users', { baseURL: base, timeout: 500 })).resolves.toBe('ok')
  expect(request).toHaveBeenCalledWith(base + 'users', expect.anything())
})

it.each([
  ['http', 'ws'],
  ['https', 'wss'],
  ['ws', 'ws'],
  ['wss', 'wss'],
])('%s 连接保留正确协议且 JSON 仅解析一次', (input, protocol) => {
  vi.stubGlobal(
    'WebSocket',
    class {
      constructor(public url: string) {}
    },
  )
  const onMessage = vi.fn()
  const client = createSocket({ url: input + '://example.test/chat', query: { id: 1 }, onMessage })
  expect(client.socket?.url).toBe(protocol + '://example.test/chat?id=1')
  const message = new MessageEvent('message', { data: '{"ok":true}' })
  const parse = vi.spyOn(JSON, 'parse')
  client.socket!.onmessage!(message)
  expect(parse).toHaveBeenCalledOnce()
  expect(onMessage).toHaveBeenCalledWith({ ok: true }, message, client)
  client.socket!.onmessage!(new MessageEvent('message', { data: '{"type":"dzs:heartbeat-ack","id":99}' }))
  expect(onMessage).toHaveBeenCalledOnce()
  client.close()
})

it('SSE 只将消息解码异常传给 onParseError', () => {
  vi.stubGlobal(
    'EventSource',
    class extends EventTarget {
      close() {}
    },
  )
  const onParseError = vi.fn()
  const onMessage = vi.fn(() => {
    throw new Error('业务回调异常')
  })
  const client = createSse({ url: '/events', parse: 'json', onMessage, onParseError })
  const source = client.eventSource!
  source.onmessage!(new MessageEvent('message', { data: 'broken' }))
  expect(onMessage).not.toHaveBeenCalled()
  expect(() => source.onmessage!(new MessageEvent('message', { data: '{}' }))).toThrow('业务回调异常')
  expect(onParseError).toHaveBeenCalledOnce()
  client.close()
})

it('SSE 自定义事件去重并在关闭后解除监听', () => {
  vi.stubGlobal(
    'EventSource',
    class extends EventTarget {
      close() {}
    },
  )
  const onMessage = vi.fn()
  const client = createSse({ url: '/events', events: ['message', 'update', 'update'], onMessage })
  const source = client.eventSource!
  source.dispatchEvent(new MessageEvent('update', { data: 'test' }))
  source.dispatchEvent(new MessageEvent('message', { data: 'test' }))
  expect(onMessage).toHaveBeenCalledTimes(2)
  client.close()
  source.dispatchEvent(new MessageEvent('update', { data: 'test' }))
  expect(onMessage).toHaveBeenCalledTimes(2)
})
