import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { gzipSync } from 'node:zlib'

for (const name of ['docs', 'docs-github']) {
 const root = path.resolve('dist/20261226', name)
 const base = name === 'docs' ? '/' : '/zsduan-summary/'
 const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
 const seen = new Set()
 function visit(file) {
  if (seen.has(file) || !fs.existsSync(file)) return
  seen.add(file)
  const js = fs.readFileSync(file, 'utf8')
  for (const match of js.matchAll(/(?:import|export)\s*[^;]*?\bfrom\s*["']([^"']+)["']|import\s*["']([^"']+)["']/g)) {
   const spec = match[1] ?? match[2]
   if (spec.startsWith('.')) visit(path.resolve(path.dirname(file), spec))
  }
 }
 for (const match of html.matchAll(/(?:src|href)="([^"]+\.js)"/g)) {
  assert.ok(match[1].startsWith(base))
  visit(path.join(root, match[1].slice(base.length)))
 }
 let bytes = 0, gzip = 0
 for (const file of seen) { const buffer = fs.readFileSync(file); bytes += buffer.length; gzip += gzipSync(buffer).length }
 for (const file of ['demo/tool-image.svg', 'demo/excel-sample.xlsx', 'guide/development.html', 'guide/deployment.html', 'guide/changelog.html', 'components/dzs-notice-bar.html']) assert.ok(fs.existsSync(path.join(root, file)), file)
 const installation = fs.readFileSync(path.join(root, 'guide/installation.html'), 'utf8')
 assert.equal(installation.split('英文文档正在适配中，目前仅提供中文文档站。').length - 1, 1)
 const notice = fs.readFileSync(path.join(root, 'components/dzs-notice-bar.html'), 'utf8')
 assert.ok(notice.includes('<th>可选值</th>'))
 assert.ok(notice.includes('number | string'))
 assert.ok(![...seen].some(file => /excel|markdown|editor|tinymce|mavon/.test(path.basename(file))))
 console.log(JSON.stringify({ name, initialJsFiles: seen.size, initialJsKB: Math.round(bytes / 1024), initialJsGzipKB: Math.round(gzip / 1024), checks: '页面、资源、base、提示和表格通过' }))
}
