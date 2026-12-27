import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { Worker as NodeWorker } from 'node:worker_threads'
import { libraryDir } from './build-paths'

// Node 没有浏览器 Worker 构造器，用独立线程运行 Vite 生成的内联脚本，验证实际收发和终止。
let replies = 0
let terminated = 0
class InlineWorker {
  private thread: NodeWorker
  onmessage?: (event: { data: unknown }) => void
  onerror?: (error: Error) => void
  constructor(url: string) {
    assert.ok(url.startsWith('data:text/javascript;base64,'))
    const code = Buffer.from(url.split(',')[1], 'base64').toString()
    this.thread = new NodeWorker(
      `
      const { parentPort } = require('node:worker_threads')
      globalThis.self = globalThis
      self.postMessage = data => parentPort.postMessage(data)
      parentPort.on('message', data => self.onmessage({ data }));
      ${code}
    `,
      { eval: true },
    )
    this.thread.on('message', (data) => {
      replies++
      this.onmessage?.({ data })
    })
    this.thread.on('error', (error) => {
      console.error(String(error))
      this.onerror?.(error)
    })
  }
  postMessage(input: unknown) {
    this.thread.postMessage(input)
  }
  terminate() {
    terminated++
    void this.thread.terminate()
  }
}

const bytes = await readFile('docs/public/demo/excel-sample.xlsx')
Object.assign(globalThis, { Worker: InlineWorker })
for (const extension of ['mjs', 'cjs']) {
  const load = (name: string) => import(pathToFileURL(resolve(libraryDir, 'tools', name + '.' + extension)).href)
  const { readExcel } = await load('excel')
  const { fileSliceMerge } = await load('file-slice')
  const file = new File([bytes], 'demo.xlsx')
  const options = { file, formats: ['jsonData'], worker: true }
  const result = await readExcel(options)
  assert.deepEqual(result, await readExcel({ ...options, worker: false }))
  assert.ok(result.jsonData[result.sheet_name[0]].length > 0)
  const sliced = await fileSliceMerge({ file, worker: true, md5: true, chunkSize: 2048 })
  const direct = await fileSliceMerge({ file, worker: false, md5: true, chunkSize: 2048 })
  assert.equal(sliced.md5, direct.md5)
  assert.deepEqual(
    sliced.list.map(({ md5 }: { md5: string }) => md5),
    direct.list.map(({ md5 }: { md5: string }) => md5),
  )
}
assert.equal(replies, 4, 'Worker 未返回全部结果')
assert.equal(terminated, replies, 'Worker 未释放')
console.log('✓ ESM 和 CommonJS 的 Excel 解析与分片摘要 Worker 均与主线程结果一致')
