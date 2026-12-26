import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'
import { buildDate } from './build-paths'

const cli = resolve('node_modules/vitepress/bin/vitepress.js')
const builds = [
  { name: '默认域名', base: '/', outDir: `../dist/${buildDate}/docs`, hash: false },
  { name: 'GitHub Pages', base: '/zsduan-summary/', outDir: `../dist/${buildDate}/docs-github`, hash: true },
]

for (const target of builds) {
  console.log(`构建文档站（${target.name}）...`)
  const result = spawnSync(process.execPath, [cli, 'build', 'docs'], {
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
    env: {
      ...process.env,
      DZS_DOCS_BASE: target.base,
      DZS_DOCS_OUT_DIR: target.outDir,
      DZS_DOCS_HASH: String(target.hash),
    },
  })

  if (result.status !== 0) {
    process.stderr.write(result.stdout || '')
    process.stderr.write(result.stderr || '')
    throw new Error(`${target.name} 文档站构建失败`)
  }

  const output = result.stdout || ''
  const completed = output.match(/build complete in [^\r\n]+/g)?.at(-1)
  console.log(`${target.name}构建完成${completed ? `（${completed}）` : ''}`)
}
