import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { build } from 'vite'

const fixture = process.argv[2]
const style = process.argv[3]
assert.ok(fixture && (style === 'css' || style === 'scss'), '缺少消费项目路径或样式类型')
const result = await build({
  configFile: false, root: fixture, logLevel: 'silent',
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
  build: { write: false, minify: true, lib: { entry: resolve(fixture, 'main.ts'), formats: ['es'] } },
})
const assets = (Array.isArray(result) ? result : [result]).flatMap(bundle => 'output' in bundle ? bundle.output : [])
const css = assets.filter(asset => asset.type === 'asset' && asset.fileName.endsWith('.css'))
  .map(asset => asset.type === 'asset' ? String(asset.source) : '').join('').replace(/\s/g, '')
assert.ok(css.includes('.dzs-button') && css.includes('--el-color-primary:#ff6b6b'), `${style} 消费端主题构建失败`)
if (style === 'css') assert.ok(css.lastIndexOf('--el-color-primary:#ff6b6b') > css.indexOf('--el-color-primary:#409eff'))
