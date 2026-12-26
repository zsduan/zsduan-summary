import { spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { access, mkdir, rename, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { buildRoot } from './build-paths'

const cli = resolve('node_modules/vitepress/bin/vitepress.js')
const builds = [
  { name: '默认域名', base: '/', directory: 'docs', hash: false },
  { name: 'GitHub Pages', base: '/zsduan-summary/', directory: 'docs-github', hash: true },
]

for (const target of builds) {
  if (process.argv.includes('--github-only') && !target.hash) continue
  const outputDir = resolve(buildRoot, target.directory)
  const stagingDir = resolve(buildRoot, `.${target.directory}-building`)
  // Only replace the dated output after a complete, successful build.
  assert.equal(dirname(outputDir), buildRoot)
  assert.equal(dirname(stagingDir), buildRoot)
  await mkdir(buildRoot, { recursive: true })
  await rm(stagingDir, { recursive: true, force: true })
  console.log(`构建文档站（${target.name}）...`)
  const result = spawnSync(process.execPath, [cli, 'build', 'docs'], {
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
    env: {
      ...process.env,
      DZS_DOCS_BASE: target.base,
      DZS_DOCS_OUT_DIR: stagingDir,
      DZS_DOCS_HASH: String(target.hash),
      GOMAXPROCS: process.env.GOMAXPROCS || '2',
      GOGC: process.env.GOGC || '50',
    },
  })

  if (result.status !== 0) {
    process.stderr.write(result.stdout || '')
    process.stderr.write(result.stderr || '')
    process.stderr.write(`构建进程状态：${result.status}，信号：${result.signal ?? '无'}${result.error ? `，错误：${result.error.message}` : ''}\n`)
    throw new Error(`${target.name} 文档站构建失败`)
  }

  await access(resolve(stagingDir, 'index.html'))
  await access(resolve(stagingDir, 'assets'))
  await rm(outputDir, { recursive: true, force: true })
  await rename(stagingDir, outputDir)
  const output = result.stdout || ''
  const completed = output.match(/build complete in [^\r\n]+/g)?.at(-1)
  console.log(`${target.name}构建完成${completed ? `（${completed}）` : ''}`)
}
