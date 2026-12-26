import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { packageRoot } from './build-paths'

const pnpm = process.env.npm_execpath
assert.ok(pnpm, '请通过 pnpm pack:check 运行')
const nodeCli = /\.[cm]?js$/.test(pnpm)
await mkdir(resolve('.artifacts'), { recursive: true })
const args = ['pack', '--pack-destination', resolve('.artifacts')]
const result = spawnSync(nodeCli ? process.execPath : pnpm, nodeCli ? [pnpm, ...args] : args, { cwd: packageRoot, encoding: 'utf8' })
process.stdout.write(result.stdout)
process.stderr.write(result.stderr)
assert.equal(result.status, 0, result.stdout + result.stderr)
const metadata = JSON.parse(await readFile(resolve(packageRoot, 'package.json'), 'utf8')) as { name: string; version: string }
console.log(`打包完成：${resolve('.artifacts', `${metadata.name}-${metadata.version}.tgz`)}`)
