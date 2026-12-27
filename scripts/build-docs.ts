import { spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { access, mkdir, readFile, readdir, rename, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { buildRoot } from './build-paths'

const cli = resolve('node_modules/vitepress/bin/vitepress.js')
// VitePress 和 esbuild 需要同时驻留。限制前者的堆，让 GC 在系统提交内存耗尽前运行。
const heapOptions = /--max[-_]old[-_]space[-_]size\b/.test(process.env.NODE_OPTIONS ?? '')
  ? []
  : ['--max-old-space-size=1280']
const builds = [
  { name: '默认域名', base: '/', directory: 'docs', hash: false },
  { name: 'GitHub Pages', base: '/zsduan-summary/', directory: 'docs-github', hash: true },
]

async function checkPages(directory: string, base: string) {
  const hashes: Record<string, string> = JSON.parse(await readFile(resolve(directory, 'hashmap.json'), 'utf8'))
  assert.ok(hashes['index.md'], '缺少文档首页模块')
  if (base !== '/') await access(resolve(directory, '.nojekyll'))
  for (const [page, hash] of Object.entries(hashes)) {
    // 深链接刷新时必须能加载完整模块，不能只有精简的首屏模块。
    await access(resolve(directory, 'assets', `${page}.${hash}.js`))
  }
  const files = await readdir(directory, { recursive: true })
  for (const file of files.filter((name) => name.endsWith('.html'))) {
    const html = await readFile(resolve(directory, file), 'utf8')
    for (const [, url] of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
      assert.ok(
        url.startsWith(base) && (base === '/' || !url.startsWith(base + base.slice(1))),
        `${file} 中的地址与部署目录 ${base} 不匹配：${url}`,
      )
    }
  }
  console.log(`✓ ${base} 文档链接与 ${Object.keys(hashes).length} 个页面模块均正常`)
}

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
  const result = spawnSync(process.execPath, [...heapOptions, cli, 'build', 'docs'], {
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
    env: {
      ...process.env,
      DZS_DOCS_BASE: target.base,
      DZS_DOCS_OUT_DIR: stagingDir,
      DZS_DOCS_HASH: String(target.hash),
      GOMAXPROCS: process.env.GOMAXPROCS || '1',
      GOMEMLIMIT: process.env.GOMEMLIMIT || '96MiB',
      GOGC: process.env.GOGC || '40',
    },
  })

  if (result.status !== 0) {
    await rm(stagingDir, { recursive: true, force: true })
    process.stderr.write(result.stdout || '')
    process.stderr.write(result.stderr || '')
    process.stderr.write(
      `构建进程状态：${result.status}，信号：${result.signal ?? '无'}${result.error ? `，错误：${result.error.message}` : ''}\n`,
    )
    throw new Error(`${target.name} 文档站构建失败`)
  }

  try {
    await access(resolve(stagingDir, 'index.html'))
    await checkPages(stagingDir, target.base)
  } catch (error) {
    await rm(stagingDir, { recursive: true, force: true })
    throw error
  }
  await rm(outputDir, { recursive: true, force: true })
  await rename(stagingDir, outputDir)
  const output = result.stdout || ''
  const completed = output.match(/build complete in [^\r\n]+/g)?.at(-1)
  console.log(`${target.name}构建完成${completed ? `（${completed}）` : ''}`)
}
