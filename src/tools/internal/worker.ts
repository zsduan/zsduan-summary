type Reply<T> = { result: T } | { error: string }

export function exposeTask<Input, Output>(task: (input: Input) => Output | Promise<Output>) {
  self.onmessage = async ({ data }: MessageEvent<Input>) => {
    try {
      self.postMessage({ result: await task(data) })
    } catch (error) {
      self.postMessage({ error: error instanceof Error ? error.message : String(error) })
    }
  }
}

/** 只发送可结构化克隆的参数，回调留在主线程。 */
export async function runTask<Input, Output>(
  size: number,
  enabled: boolean | undefined,
  load: () => Promise<{ default: new () => Worker }>,
  input: Input,
  task: (input: Input) => Output | Promise<Output>,
): Promise<Output> {
  if (typeof Worker === 'undefined' || !(enabled ?? size >= 5 * 1024 * 1024)) return task(input)
  let worker: Worker | undefined
  let reply: Reply<Output>
  try {
    const { default: TaskWorker } = await load()
    const instance = (worker = new TaskWorker())
    reply = await new Promise<Reply<Output>>((resolve, reject) => {
      instance.onmessage = (event) => resolve(event.data)
      instance.onmessageerror = instance.onerror = reject
      instance.postMessage(input)
    })
  } catch {
    // 部署环境可能不允许创建 Blob Worker。
    return task(input)
  } finally {
    worker?.terminate()
  }
  if ('error' in reply) throw new Error(reply.error)
  return reply.result
}
