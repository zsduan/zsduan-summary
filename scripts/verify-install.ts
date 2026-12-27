import assert from 'node:assert/strict'
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { gunzipSync } from 'node:zlib'
import { buildDate, buildRoot, docsDir, packageRoot, githubDocsDir } from './build-paths'
import { withConsumer } from './consumer-fixture'

const root = resolve('.')
assert.equal(packageRoot, resolve(buildRoot, 'dzs-ui'))
assert.equal(buildRoot, resolve('dist', buildDate))
assert.ok(existsSync(resolve(packageRoot, 'package.json')))
assert.ok(existsSync(resolve(packageRoot, 'README.md')))
assert.ok(existsSync(resolve(packageRoot, 'dist', 'index.mjs')))
assert.ok(existsSync(resolve(docsDir, 'index.html')))
assert.ok(existsSync(resolve(githubDocsDir, 'index.html')))
assert.deepEqual((await readdir(buildRoot)).sort(), ['docs', 'docs-github', 'dzs-ui'], '日期目录必须只包含组件库和两套文档')
const metadata = JSON.parse(await readFile(resolve(packageRoot, 'package.json'), 'utf8')) as { version: string }
const pnpm = process.env.npm_execpath
assert.ok(pnpm, '请通过 pnpm verify:install 运行')
const nodeCli = /\.[cm]?js$/.test(pnpm)
function runPnpm(args: string[], cwd = root) {
  const result = spawnSync(nodeCli ? process.execPath : pnpm!, nodeCli ? [pnpm!, ...args] : args, { cwd, encoding: 'utf8' })
  assert.equal(result.status, 0, result.stdout + result.stderr)
}

await mkdir(resolve('.artifacts'), { recursive: true })
runPnpm(['pack', '--pack-destination', resolve('.artifacts')], packageRoot)
const tarball = resolve('.artifacts', `dzs-ui-${metadata.version}.tgz`)
const tar = gunzipSync(await readFile(tarball))
const packedFiles: string[] = []
for (let offset = 0; offset + 512 <= tar.length;) {
  const name = tar.toString('utf8', offset, offset + 100).replace(/\0.*$/, '')
  if (!name) break
  const size = parseInt(tar.toString('ascii', offset + 124, offset + 136).replace(/\0/g, '').trim(), 8) || 0
  packedFiles.push(name)
  offset += 512 + Math.ceil(size / 512) * 512
}
assert.ok(packedFiles.some(file => file.includes('dist/styles/var.scss')))
for (const file of ['README.md', 'README_ZH.md', 'LICENSE', 'package.json']) {
  assert.ok(packedFiles.includes('package/' + file), `发布包缺少 ${file}`)
}
assert.ok(packedFiles.every(file => /^package\/(?:dist\/(?!docs(?:-github)?\/)|README(?:_ZH)?\.md$|LICENSE$|package\.json$)/.test(file)), '发布包混入了非库文件')
console.log(`✓ 发布包文件白名单通过，共 ${packedFiles.length} 个文件`)

const versions = Object.fromEntries(await Promise.all(['vue', 'element-plus', 'sass'].map(async name => [
  name, (JSON.parse(await readFile(resolve('node_modules', name, 'package.json'), 'utf8')) as { version: string }).version,
])))
for (const mode of ['css', 'scss', 'copy'] as const) {
  await withConsumer(mode, fixture => verifyConsumer(fixture, mode))
}

async function verifyConsumer(fixture: string, mode: 'css' | 'scss' | 'copy') {
  const style = mode === 'scss' ? 'scss' : 'css'
  await writeFile(resolve(fixture, 'package.json'), JSON.stringify({
    name: `dzs-${mode}-consumer`, private: true, type: 'module',
    dependencies: {
      ...(mode === 'copy' ? {} : { 'dzs-ui': `file:${tarball.replace(/\\/g, '/')}` }),
      vue: versions.vue, 'element-plus': versions['element-plus'],
    },
    ...(style === 'scss' ? { devDependencies: { sass: versions.sass } } : {}),
  }, null, 2))
  runPnpm(['install', '--ignore-workspace', '--prefer-offline', '--ignore-scripts'], fixture)
  if (mode === 'copy') await cp(packageRoot, resolve(fixture, 'node_modules/dzs-ui'), { recursive: true })
  const runtime = spawnSync(process.execPath, ['--input-type=commonjs', '-e', `
    const assert = require('node:assert/strict');
    assert.ok(require('dzs-ui').DzsButton);
    for (const entry of ['dzs-ui/dzs-button', 'dzs-ui/tools', 'dzs-ui/tools/debounce', 'dzs-ui/tools/deep-clone']) assert.ok(require(entry));
  `], { cwd: fixture, encoding: 'utf8' })
  assert.equal(runtime.status, 0, runtime.stdout + runtime.stderr)
  if (mode === 'css') {
    const editor = spawnSync(process.execPath, [resolve('node_modules/tsx/dist/cli.mjs'), resolve('scripts/verify-editor.ts'), fixture], { encoding: 'utf8' })
    assert.equal(editor.status, 0, editor.stdout + editor.stderr)
    console.log(editor.stdout.trim())
  }
  await writeFile(resolve(fixture, 'main.ts'), `import { createApp, h } from 'vue'
import DzsUI from 'dzs-ui'
import { DzsButton } from 'dzs-ui/dzs-button'
import { debounce } from 'dzs-ui/tools/debounce'
import * as tools from 'dzs-ui/tools'
${style === 'css' ? "import 'dzs-ui/dist/style.css'; import './custom.css'" : "import './theme.scss'"}
const report = debounce((event: MouseEvent) => console.log(event.clientX), 100)
console.log(tools.generateTheme('#ff6b6b'))
createApp({ render: () => h(DzsButton, { type: 'primary', onClick: report }, () => '消费端按钮') }).use(DzsUI).mount('#app')
`)
  if (style === 'css') {
    await writeFile(resolve(fixture, 'custom.css'), ':root { --el-color-primary: #ff6b6b; }')
    const manifest = JSON.parse(await readFile(resolve(fixture, 'package.json'), 'utf8')) as { devDependencies?: Record<string, string> }
    assert.ok(!manifest.devDependencies?.sass, 'CSS 消费项目不应安装 Sass')
  } else {
    await writeFile(resolve(fixture, 'theme.scss'), "@forward 'dzs-ui/dist/style.scss' with ($dzs-color-primary: #ff6b6b);")
  }
  // 独立构建进程退出后释放 Rollup / Sass 内存，再进行类型检查。
  const compiled = spawnSync(process.execPath, [resolve('node_modules/tsx/dist/cli.mjs'), resolve('scripts/verify-consumer-build.ts'), fixture, style], { encoding: 'utf8' })
  assert.equal(compiled.status, 0, compiled.stdout + compiled.stderr)
  await writeFile(resolve(fixture, 'tsconfig.json'), JSON.stringify({ compilerOptions: {
    target: 'ES2022', module: 'ESNext', moduleResolution: 'Bundler', strict: true, skipLibCheck: true, lib: ['ES2022', 'DOM'], noEmit: true,
  }, include: ['main.ts'] }))
  const check = spawnSync(process.execPath, ['--max-old-space-size=512', resolve('node_modules/vue-tsc/bin/vue-tsc.js'), '--noEmit', '-p', resolve(fixture, 'tsconfig.json')], { cwd: fixture, encoding: 'utf8' })
  assert.equal(check.status, 0, check.stdout + check.stderr)
  console.log(mode === 'copy'
    ? '✓ 整体复制 dist 到独立项目 node_modules/dzs-ui：运行时入口、类型、打包和 CSS 均正常'
    : `✓ 独立 ${style.toUpperCase()} 项目：从 tgz 安装、运行时入口、类型检查、实际打包和主题覆盖${style === 'css' ? '（未安装 Sass）' : ''}`)
}
