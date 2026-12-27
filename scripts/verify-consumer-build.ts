import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { build } from 'vite'

const fixture = process.argv[2]
const style = process.argv[3]
assert.ok(fixture && (style === 'css' || style === 'scss'), '缺少消费项目路径或样式类型')
const result = await build({
  configFile: false,
  root: fixture,
  logLevel: 'silent',
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
  build: {
    write: false,
    minify: true,
    lib: { entry: resolve(fixture, 'main.ts'), formats: ['es'] },
    // CSS 验证完整消费包，SCSS 验证外置对等依赖后的主题编译。
    rollupOptions: { external: style === 'scss' ? ['vue', 'element-plus'] : [] },
  },
})
const assets = (Array.isArray(result) ? result : [result]).flatMap((bundle) =>
  'output' in bundle ? bundle.output : [],
)
// 确保消费端 Vite 的第二次 tree shaking 保留实际执行注册的模块。
const modules = assets.flatMap((asset) =>
  asset.type === 'chunk'
    ? Object.entries(asset.modules)
        .filter(([, info]) => info.renderedLength > 0)
        .map(([id]) => id.replace(/\\/g, '/'))
    : [],
)
for (const file of [
  'themes/silver/theme',
  'models/dom/model',
  'icons/default/icons',
  'plugins/image/plugin',
  'plugins/table/plugin',
]) {
  assert.ok(
    modules.some((id) => id.endsWith('/vendor/tinymce/' + file + '.mjs')),
    '消费端丢失 TinyMCE 注册模块 ' + file,
  )
}
const css = assets
  .filter((asset) => asset.type === 'asset' && asset.fileName.endsWith('.css'))
  .map((asset) => (asset.type === 'asset' ? String(asset.source) : ''))
  .join('')
  .replace(/\s/g, '')
assert.ok(css.includes('.dzs-button') && css.includes('--el-color-primary:#ff6b6b'), `${style} 消费端主题构建失败`)
if (style === 'css')
  assert.ok(css.lastIndexOf('--el-color-primary:#ff6b6b') > css.indexOf('--el-color-primary:#409eff'))
