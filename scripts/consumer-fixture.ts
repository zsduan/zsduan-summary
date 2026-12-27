import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, resolve } from 'node:path'

// 仓库内的子目录可以向上解析到开发依赖，无法发现发布包缺失的模块和声明。
export async function withConsumer(name: string, run: (root: string) => Promise<void>) {
  const parent = resolve(tmpdir())
  const root = await mkdtemp(resolve(parent, 'dzs-' + name + '-'))
  assert.equal(dirname(root), parent)
  try {
    await run(root)
  } finally {
    await rm(root, { recursive: true, force: true, maxRetries: 3 })
  }
}
