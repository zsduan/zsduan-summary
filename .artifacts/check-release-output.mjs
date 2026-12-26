import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'

const root = path.resolve('dist/20261226')
const packageRoot = path.join(root, 'dzs-ui')
const metadata = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'))
for (const file of ['dist/index.mjs', 'dist/index.cjs', 'dist/index.d.ts', 'README.md', 'README_ZH.md', 'LICENSE']) assert.ok(fs.existsSync(path.join(packageRoot, file)), file)
for (const component of ['dzs-editor', 'dzs-markdown']) {
 const types = fs.readFileSync(path.join(packageRoot, 'dist/components', component, 'types.d.ts'), 'utf8')
 assert.match(types, /dark\?: boolean/)
}
for (const name of ['docs', 'docs-github']) {
 const directory = path.join(root, name)
 const base = name === 'docs' ? '/' : '/zsduan-summary/'
 const home = fs.readFileSync(path.join(directory, 'index.html'), 'utf8')
 const install = fs.readFileSync(path.join(directory, 'guide/installation.html'), 'utf8')
 assert.ok(home.includes(`src="${base}assets/`))
 assert.ok(home.includes('英文文档正在适配中'))
 assert.ok(!install.includes('英文文档正在适配中'))
 assert.ok(home.includes('渝ICP备2023001910号'))
 assert.ok(install.includes('aria-label="返回顶部"'))
 for (const component of ['dzs-editor', 'dzs-markdown']) {
  const page = fs.readFileSync(path.join(directory, 'components', component + '.html'), 'utf8')
  assert.ok(page.includes('<td>dark</td>'))
 }
 for (const resource of ['demo/tool-image.svg', 'demo/excel-sample.xlsx', 'assets']) assert.ok(fs.existsSync(path.join(directory, resource)))
 console.log(`${name}: HTML、资源路径、新参数、备案与公共布局通过`)
}
console.log(`lib: ${metadata.name}@${metadata.version}，入口、类型与 README 齐全`)
