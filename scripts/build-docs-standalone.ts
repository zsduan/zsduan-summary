import assert from 'node:assert/strict'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { basename, dirname, extname, relative, resolve, sep } from 'node:path'
import { build } from 'esbuild'
import { createSourceFile, forEachChild, isCallExpression, isFunctionExpression, isVariableDeclaration, ScriptTarget, SyntaxKind } from 'typescript'
import { docsDir } from './build-paths'

// VitePress 负责 Markdown/SSR；此步骤将客户端和所有页面封装成普通内联脚本。
// 不使用浏览器 ES Module、fetch 页面或外部字体，index.html 可单独复制。
const outputDir = docsDir
const indexFile = resolve(outputDir, 'index.html')
let html = await readFile(indexFile, 'utf8')
const entry = html.match(/<script\b[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/)?.[1]
assert.ok(entry, '文档入口结构已变化，无法生成单文件文档')

function outputPath(url: string, directory = outputDir) {
  const file = resolve(directory, decodeURIComponent(url.split(/[?#]/)[0]).replace(/^\//, ''))
  assert.ok(file.startsWith(outputDir + sep), `文档资源越界：${url}`)
  return file
}
async function filesIn(directory: string): Promise<string[]> {
  const result: string[] = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = resolve(directory, entry.name)
    if (entry.isDirectory()) result.push(...await filesIn(file))
    else result.push(file)
  }
  return result
}
const mime: Record<string, string> = {
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
}
async function dataUrl(file: string) {
  return `data:${mime[extname(file)] || 'application/octet-stream'};base64,${(await readFile(file)).toString('base64')}`
}
const publicAssets = new Map<string, string>()
for (const file of await filesIn(resolve('docs/public'))) {
  if (mime[extname(file)]) publicAssets.set('/' + relative(resolve('docs/public'), file).replace(/\\/g, '/'), await dataUrl(file))
}
function inlinePublicAssets(source: string) {
  for (const [url, data] of publicAssets) source = source.replaceAll(url, data)
  return source
}
function removeResourcePreload(source: string) {
  if (!source.includes('vite:preloadError')) return source
  const parsed = createSourceFile('chunk.js', source, ScriptTarget.Latest)
  const replacements: Array<{ start: number; end: number }> = []
  function visit(node: import('typescript').Node) {
    if (isVariableDeclaration(node) && node.initializer && isFunctionExpression(node.initializer)) {
      const body = node.initializer.getText(parsed)
      if (body.includes('vite:preloadError') && /document\.createElement\(["']link["']\)/.test(body)) {
        replacements.push({ start: node.initializer.getStart(parsed), end: node.initializer.end })
        return
      }
    }
    forEachChild(node, visit)
  }
  visit(parsed)
  assert.ok(replacements.length, 'Vite 资源预加载器结构已变化，请更新单文件构建适配')
  // 单文件转换后模块是普通对象，补充 ESM 标记供 Vue 的异步组件解包 default。
  const loader = '(load) => load().then(module => Object.assign({}, module, { __esModule: true }))'
  for (const edit of replacements.reverse()) source = source.slice(0, edit.start) + loader + source.slice(edit.end)
  return source
}

const assetsDir = resolve(outputDir, 'assets')
const pages = (await filesIn(assetsDir)).filter(file => /\.md\.[^.]+\.js$/.test(file))
assert.ok(pages.length, '没有找到文档页面模块')
const registry = `const pages = {${pages.map(file => `${JSON.stringify(basename(file))}: () => import(${JSON.stringify(file)})`).join(',')}};
export function loadPage(url) {
  const name = url.split('/').pop().split('?')[0];
  const load = pages[name];
  return load ? load() : Promise.reject(new Error('Page not bundled: ' + name));
}`
const result = await build({
  entryPoints: [outputPath(entry)], bundle: true, write: false, format: 'iife', platform: 'browser',
  target: 'es2020', minify: true, legalComments: 'inline', ignoreAnnotations: true,
  define: { 'import.meta.url': 'location.href' },
  plugins: [{
    name: 'dzs-inline-doc-pages',
    setup(builder) {
      builder.onResolve({ filter: /^dzs:pages$/ }, () => ({ path: 'pages', namespace: 'dzs-docs' }))
      builder.onLoad({ filter: /.*/, namespace: 'dzs-docs' }, () => ({ contents: registry, resolveDir: outputDir, loader: 'js' }))
      builder.onLoad({ filter: /\.js$/ }, async args => {
        let source = removeResourcePreload(inlinePublicAssets(await readFile(args.path, 'utf8')))
        // VitePress 的页面和本地搜索通过变量路径 import，统一改为包内注册表。
        const expression = /\bimport\(\s*(?:\/\*.*?\*\/\s*)?([\w$]+)\s*\)/g
        if (expression.test(source)) {
          source = `import {loadPage as __dzsLoadPage} from 'dzs:pages';\n` + source.replace(expression, '__dzsLoadPage($1)')
        }
        return { contents: source, resolveDir: dirname(args.path), loader: 'js' }
      })
    },
  }],
})
const script = result.outputFiles[0].text
const parsed = createSourceFile('docs.js', script, ScriptTarget.Latest)
function checkImports(node: import('typescript').Node) {
  assert.ok(!(isCallExpression(node) && node.expression.kind === SyntaxKind.ImportKeyword), '单文件文档不应残留动态模块加载')
  forEachChild(node, checkImports)
}
checkImports(parsed)

async function inlineCss(css: string, file: string) {
  const references = [...css.matchAll(/url\(\s*(['"]?)([^'"\s)]+)\1\s*\)/g)]
  for (const match of references) {
    const url = match[2]
    if (/^(?:data:|https?:|#|\/\/)/i.test(url)) continue
    const target = outputPath(url, url.startsWith('/') ? outputDir : dirname(file))
    css = css.replaceAll(match[0], `url("${await dataUrl(target)}")`)
  }
  return css
}
const includedStyles = new Set<string>()
for (const match of [...html.matchAll(/<link\b[^>]*>/g)]) {
  const tag = match[0]
  const href = tag.match(/\bhref="([^"]+)"/)?.[1]
  if (/\brel="[^"]*stylesheet/.test(tag) && href) {
    const file = outputPath(href)
    includedStyles.add(file)
    const css = await inlineCss(await readFile(file, 'utf8'), file)
    html = html.replace(tag, () => `<style>${css}</style>`)
  } else if (/\brel="[^"]*(?:preload|prefetch)/.test(tag)) html = html.replace(tag, '')
}
for (const file of (await filesIn(outputDir)).filter(file => file.endsWith('.css') && !includedStyles.has(file))) {
  const css = await inlineCss(await readFile(file, 'utf8'), file)
  html = html.replace('</head>', () => `<style>${css}</style>\n</head>`)
}
html = inlinePublicAssets(html).replace(/<script\b[^>]*type="module"[^>]*>[\s\S]*?<\/script>/g, '')
html = html.replace(/\bhref="\/(?!\/)([^"]*)"/g, 'href="#/$1"')
// 编码后用普通 script 执行，避免编辑器内的 HTML 示例被 HTML 解析器当成标签。
const encodedScript = Buffer.from(script).toString('base64')
const bootstrap = `<script>(()=>{
const links=()=>{for(const link of document.querySelectorAll('a[href^="/"]')){const href=link.getAttribute('href');if(href&&!href.startsWith('//')&&!link.hasAttribute('download'))link.setAttribute('href','#'+href)}};
new MutationObserver(links).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});links();
const script=document.createElement('script');script.textContent=new TextDecoder().decode(Uint8Array.from(atob('${encodedScript}'),c=>c.charCodeAt(0)));document.body.appendChild(script)
})();</script>`
html = html.replace('</body>', () => `${bootstrap}\n</body>`)
await writeFile(indexFile, html)

// 其他静态 HTML 只保留相对入口跳转，直接双击子页面也能进入同一份文档。
for (const file of (await filesIn(outputDir)).filter(file => file.endsWith('.html') && file !== indexFile)) {
  const route = relative(outputDir, file).replace(/\\/g, '/').replace(/index\.html$/, '')
  const target = relative(dirname(file), indexFile).replace(/\\/g, '/') + '#/' + route
  await writeFile(file, `<!doctype html><html lang="zh-CN"><meta charset="UTF-8"><title>dzs-ui</title><a href="${target}">打开文档</a><script>location.replace(${JSON.stringify(target)} + (location.hash.startsWith('#/') ? '' : location.hash))</script></html>`)
}
console.log(`单文件文档：${indexFile} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB，${pages.length} 个页面)`)
