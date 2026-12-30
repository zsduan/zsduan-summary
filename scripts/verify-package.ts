import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { lstat, mkdir, readFile, readdir, realpath, symlink, unlink, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { spawnSync } from 'node:child_process'
import { compileStringAsync } from 'sass'
import { build } from 'vite'
import ts from 'typescript'
import { components } from './components'
import { libraryDir, packageRoot } from './build-paths'
import { Window } from 'happy-dom'

const manifest = JSON.parse(await readFile(resolve(packageRoot, 'package.json'), 'utf8')) as Record<string, unknown>
assert.equal(manifest.main, './dist/index.cjs')
assert.equal(manifest.module, './dist/index.mjs')
assert.equal(manifest.types, './dist/index.d.ts')
assert.equal(manifest.type, 'module')
assert.ok(!('scripts' in manifest) && !('devDependencies' in manifest) && !('private' in manifest))
assert.ok(!JSON.stringify(manifest.exports).includes('./dist/dist/'), '完整包的导出路径重复嵌套')
assert.ok(!existsSync(resolve(packageRoot, 'index.mjs')), '外层 dist 不应残留旧的平铺产物')
const required = [
  'index.mjs', 'index.cjs', 'index.d.ts', 'types/global.d.ts',
  'components/dzs-button/index.mjs', 'components/dzs-button/index.cjs',
  'components/dzs-button/dzs-button.vue.d.ts',
  'tools/index.mjs', 'tools/index.d.ts', 'tools/debounce.mjs', 'tools/debounce.d.ts',
  'style.css', 'style.scss', 'styles/var.scss', 'theme-chalk/dzs-button.css',
]
for (const { slug } of components) {
  required.push(`theme-chalk/${slug}.css`)
  for (const extension of ['mjs', 'cjs', 'd.ts']) required.push(`components/${slug}/index.${extension}`)
}
for (const file of required) assert.ok(existsSync(resolve(libraryDir, file)), `产物缺失：${file}`)
assert.match(await readFile(resolve(libraryDir, 'index.d.ts'), 'utf8'), /import ['"]\.\/types\/global['"]/)
const css = await readFile(resolve(libraryDir, 'style.css'), 'utf8')
for (const selector of ['.dzs-button', '.dzs-button-spinner', '.el-message', '.el-message-box', '.el-notification', '.el-loading-mask']) {
  assert.ok(css.includes(selector), `样式缺失：${selector}`)
}
const buttonRuntime = await readFile(resolve(libraryDir, 'components/dzs-button/dzs-button.vue.mjs'), 'utf8')
assert.ok(!buttonRuntime.includes('element-plus'), '原生按钮不应导入 Element Plus')
const buttonStyle = await readFile(resolve(libraryDir, 'theme-chalk/dzs-button.css'), 'utf8')
assert.ok(!buttonStyle.includes('.el-button'), '独立按钮样式不应包含 ElButton 样式')
const codeInput = 'dzs-verification-code-input'
const codeRuntime = await readFile(resolve(libraryDir, `components/${codeInput}/${codeInput}.vue.mjs`), 'utf8')
const codeStyle = await readFile(resolve(libraryDir, `theme-chalk/${codeInput}.css`), 'utf8')
assert.ok(!codeRuntime.includes('element-plus'), '原生验证码输入框不应导入 Element Plus')
assert.ok(codeStyle.includes('.dzs-button') && !codeStyle.includes('.el-input'), '验证码输入框应包含 DzsButton 样式并独立于 ElInput')
const progressRuntime = await readFile(resolve(libraryDir, 'components/dzs-progress/dzs-progress.vue.mjs'), 'utf8')
const progressStyle = await readFile(resolve(libraryDir, 'theme-chalk/dzs-progress.css'), 'utf8')
assert.ok(!progressRuntime.includes('element-plus'), '原生进度条不应导入 Element Plus')
assert.ok(!progressStyle.includes('.el-progress'), '独立进度条样式不应包含 ElProgress 样式')
const vars = await readFile(resolve(libraryDir, 'styles/var.scss'), 'utf8')
assert.ok(vars.split('\n').filter(line => line.startsWith('$')).every(line => line.includes('!default')))
const themed = await compileStringAsync(`@forward 'style.scss' with ($dzs-color-primary: #ff6b6b);`, {
  loadPaths: [libraryDir, resolve('node_modules')], style: 'compressed',
})
for (const variable of ['--el-color-primary:#ff6b6b', '--el-color-primary-light-9:#fff0f0', '--el-color-primary-dark-2:#cc5656']) {
  const normalized = themed.css.replace(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/g, (_, r: string, g: string, b: string) => '#' + [r, g, b].map(n => Number(n).toString(16).padStart(2, '0')).join('')).replace(/\s/g, '')
  assert.ok(normalized.includes(variable), `SCSS 覆盖未生效：${variable}\n${normalized.slice(-800)}`)
}
console.log('✓ 产物结构、全局声明、函数式样式、SCSS 配置与完整色阶')

// 运行新日期目录中的真实 ESM/CJS 入口文件。
const browser = new Window()
const browserGlobals = browser as unknown as Record<string, unknown>
for (const key of ['window', 'document', 'Node', 'Element', 'HTMLElement', 'SVGElement', 'HTMLButtonElement', 'navigator']) {
  Object.defineProperty(globalThis, key, { configurable: true, value: key === 'window' ? browser : key === 'document' ? browser.document : browserGlobals[key] })
}
const library = await import(pathToFileURL(resolve(libraryDir, 'index.mjs')).href)
const button = await import(pathToFileURL(resolve(libraryDir, 'components/dzs-button/index.mjs')).href)
const tools = await import(pathToFileURL(resolve(libraryDir, 'tools/index.mjs')).href)
const debounceModule = await import(pathToFileURL(resolve(libraryDir, 'tools/debounce.mjs')).href)
assert.equal(library.DzsButton, button.DzsButton)
assert.equal(typeof library.default.install, 'function')
assert.equal(typeof tools.deepClone, 'function')
assert.equal(typeof debounceModule.debounce, 'function')
const require = createRequire(resolve(packageRoot, 'package.json'))
for (const path of [
  resolve(libraryDir, 'index.cjs'),
  resolve(libraryDir, 'components/dzs-button/index.cjs'),
  resolve(libraryDir, 'tools/index.cjs'),
  resolve(libraryDir, 'tools/debounce.cjs'),
]) {
  assert.ok(require(path), `CommonJS 入口加载失败：${path}`)
}
// 每一个公开子路径都必须保留声明中的值导出，包括仅子路径使用的默认导出。
const entries = [
  'index', 'directives/index', 'tools/request/index',
  ...components.map(({ slug }) => `components/${slug}/index`),
  ...(await readdir(resolve(libraryDir, 'tools'))).filter(name => name.endsWith('.d.ts')).map(name => 'tools/' + name.slice(0, -5)),
]
const declarations = entries.map(name => resolve(libraryDir, name + '.d.ts'))
const program = ts.createProgram(declarations, {
  module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, skipLibCheck: true, noEmit: true,
})
const checker = program.getTypeChecker()
for (const [i, entry] of entries.entries()) {
  const file = program.getSourceFile(declarations[i])
  assert.ok(file, `声明缺失：${entry}`)
  const symbol = checker.getSymbolAtLocation(file)
  assert.ok(symbol, `声明不是模块：${entry}`)
  const esm = await import(pathToFileURL(resolve(libraryDir, entry + '.mjs')).href)
  const cjs = require(resolve(libraryDir, entry + '.cjs'))
  for (const exported of checker.getExportsOfModule(symbol)) {
    if (exported.declarations?.some(ts.isTypeOnlyExportDeclaration)) continue
    const target = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
    if (!(target.flags & ts.SymbolFlags.Value)) continue
    assert.ok(exported.name in esm, `${entry}.mjs 缺失 ${exported.name}`)
    assert.ok(exported.name in cjs, `${entry}.cjs 缺失 ${exported.name}`)
  }
}
console.log(`✓ ${entries.length} 个入口的 ESM / CommonJS 与类型声明一致`)

// 隔离的本地 link 消费项目：不依赖源码 alias，验证发布包路径和模板类型。
const fixture = resolve('.verify/linked-consumer')
await mkdir(resolve(fixture, 'node_modules'), { recursive: true })
await writeFile(resolve(fixture, 'package.json'), JSON.stringify({ name: 'dzs-linked-consumer', private: true, type: 'module' }))
for (const [name, target] of [['dzs-ui', packageRoot], ['vue', resolve('node_modules/vue')], ['element-plus', resolve('node_modules/element-plus')]] as const) {
  const link = resolve(fixture, 'node_modules', name)
  if (existsSync(link) && await realpath(link) !== await realpath(target)) {
    assert.ok((await lstat(link)).isSymbolicLink(), `只允许更新校验项目的符号链接：${link}`)
    await unlink(link)
  }
  if (!existsSync(link)) await symlink(target, link, 'junction')
}
await writeFile(resolve(fixture, 'tsconfig.json'), JSON.stringify({
  compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'Bundler', strict: true, skipLibCheck: true, lib: ['ES2022', 'DOM'], noEmit: true },
  vueCompilerOptions: { strictTemplates: true }, include: ['*.ts', '*.vue'],
}))
await writeFile(resolve(fixture, 'main.ts'), `import { createApp } from 'vue'
import DzsUI, { type DzsButtonProps } from 'dzs-ui'
import DzsButton from 'dzs-ui/dzs-button'
import { createGeoPayload } from 'dzs-ui/dzs-qr-code'
import request from 'dzs-ui/tools/request'
import { getCalendar } from 'dzs-ui/tools/calendar'
import { DzsButton as Nested } from 'dzs-ui/components/dzs-button'
import { debounce } from 'dzs-ui/tools/debounce'
import * as tools from 'dzs-ui/tools'
import App from './app.vue'
const props: DzsButtonProps = { nativeType: 'submit', size: 'small', plain: true }
const value: number | undefined = debounce((n: number) => n * 2, 100)(2)
createApp(App).use(DzsUI)
console.log(DzsButton, Nested, tools.generateTheme('#409eff'), props, value, createGeoPayload(1, 2), request, getCalendar(new Date()))
`)
await writeFile(resolve(fixture, 'app.vue'), `<script setup lang="ts">
const click = (event: MouseEvent) => console.log(event.clientX)
</script>
<template>
  <dzs-button type="primary" loading-text="提交中" plain @click="click">全局类型</dzs-button>
  <!-- @vue-expect-error -->
  <dzs-button size="invalid-size">类型必须报错</dzs-button>
</template>
`)
const check = spawnSync(process.execPath, [resolve('node_modules/vue-tsc/bin/vue-tsc.js'), '--noEmit', '-p', resolve(fixture, 'tsconfig.json')], { encoding: 'utf8' })
assert.equal(check.status, 0, check.stdout + check.stderr)
console.log('✓ 隔离 link 消费项目：整体 / 按需 / 工具的类型与全局模板属性校验')

await writeFile(resolve(fixture, 'utility.ts'), `import { generateTheme } from 'dzs-ui/tools/color'; console.log(generateTheme('#409eff'))`)
const output = await build({
  configFile: false, logLevel: 'silent', root: fixture,
  build: { write: false, lib: { entry: resolve(fixture, 'utility.ts'), formats: ['es'] }, minify: false },
})
for (const result of Array.isArray(output) ? output : [output]) {
  if (!('output' in result)) continue
  for (const chunk of result.output) {
    if (chunk.type !== 'chunk') continue
    assert.ok(!chunk.code.includes('deepClone') && !chunk.code.includes('debounce') && !chunk.code.includes('defineComponent'))
    assert.ok(!Object.keys(chunk.modules).some(id => /element-plus|@vue|\/vue\//.test(id.replace(/\\/g, '/'))))
  }
}
assert.ok(!(await readdir('src/components')).some(name => /^(?:input|table)$/i.test(name)))
console.log('✓ 工具入口 tree-shaking：无 Vue / Element Plus / 无关工具代码；组件目录检查通过')
