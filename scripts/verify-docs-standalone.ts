import assert from 'node:assert/strict'
import { copyFile, mkdtemp, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { Window } from 'happy-dom'
import { docsDir } from './build-paths'

const directory = await mkdtemp(join(tmpdir(), 'dzs-offline-doc-'))
const copiedFile = join(directory, 'index.html')
await copyFile(join(docsDir, 'index.html'), copiedFile)
const html = await readFile(copiedFile, 'utf8')
assert.match(html, /^<!doctype html>/i)
assert.ok(!/<script\b[^>]*\bsrc=|<script\b[^>]*type="module"/i.test(html))

for (const url of [pathToFileURL(copiedFile).href + '#/components/dzs-editor.html', 'https://example.github.io/any/nested/index.html']) {
  const win = new Window({ url, settings: { disableJavaScriptEvaluation: true, disableJavaScriptFileLoading: true, disableCSSFileLoading: true, timer: { maxIntervalIterations: 1, maxTimeout: 200 } } })
  const errors: string[] = []
  win.addEventListener('error', event => errors.push(String((event as unknown as { message: string }).message)))
  win.addEventListener('unhandledrejection', event => errors.push(String((event as unknown as { reason: unknown }).reason)))
  win.fetch = async target => { errors.push(`意外请求：${target}`); throw new Error(String(target)) }
  async function settle() {
    for (let attempt = 0; attempt < 4; attempt++) {
      win.eval('void 0')
      await new Promise(resolve => setTimeout(resolve, 40))
      await Promise.race([win.happyDOM.whenAsyncComplete(), new Promise(resolve => setTimeout(resolve, 100))])
    }
  }
  async function navigate(name: string) {
    const link = Array.from(win.document.querySelectorAll('a')).find(anchor => anchor.getAttribute('href')?.includes('/components/' + name))
    assert.ok(link, `缺少菜单：${name}`)
    link.dispatchEvent(new win.MouseEvent('click', { bubbles: true }))
    await settle()
  }
  try {
    win.document.write(html)
    win.document.close()
    // Happy DOM 没有实现浏览器的标准文档模式、布局与表单默认 tabIndex。
    Object.defineProperty(win.document, 'compatMode', { value: 'CSS1Compat' })
    Object.defineProperty(win.HTMLElement.prototype, 'getClientRects', { configurable: true, value: () => [new win.DOMRect(0, 0, 100, 30)] })
    for (const prototype of [win.HTMLInputElement.prototype, win.HTMLButtonElement.prototype]) {
      Object.defineProperty(prototype, 'tabIndex', { configurable: true, get() { return Number(this.getAttribute('tabindex') ?? 0) } })
    }
    win.happyDOM.settings.disableJavaScriptEvaluation = false
    for (const script of Array.from(win.document.querySelectorAll('script'))) win.eval(script.textContent)
    await settle()
    const physicalPath = win.location.pathname
    if (url.startsWith('file:')) {
      assert.ok(win.document.querySelector('.tox-tinymce'), '本地 TinyMCE 没有初始化')
      win.document.querySelector('.VPNavBarSearch button')?.dispatchEvent(new win.MouseEvent('click', { bubbles: true }))
      await settle()
      const input = win.document.querySelector('.VPLocalSearchBox input') as import('happy-dom').HTMLInputElement | null
      assert.ok(input, '离线搜索未加载')
      input.value = 'Markdown'
      input.dispatchEvent(new win.Event('input', { bubbles: true }))
      await settle()
      assert.ok(win.document.querySelectorAll('.VPLocalSearchBox .result').length, '离线搜索没有结果')
      win.document.querySelector('.VPLocalSearchBox .backdrop')?.dispatchEvent(new win.MouseEvent('click', { bubbles: true }))
      await settle()
    }
    await navigate('dzs-markdown')
    assert.ok(win.document.querySelector('.v-note-op'))
    assert.ok(win.document.querySelector('.v-show-content'))
    await navigate('dzs-upload-file')
    assert.ok(win.document.querySelector('.el-upload-dragger'))
    await navigate('dzs-header-button')
    const add = Array.from(win.document.querySelectorAll('.dzs-header-button button')).find(button => button.textContent.includes('添加'))
    assert.ok(add, '顶部操作栏没有渲染')
    add.dispatchEvent(new win.MouseEvent('click', { bubbles: true }))
    await settle()
    assert.match(win.document.querySelector('.VPContent .demo-status')?.textContent || '', /第 1 次操作：add/)
    await navigate('dzs-dialog')
    win.document.querySelector('.VPContent .demo-block__preview .dzs-button')?.dispatchEvent(new win.MouseEvent('click', { bubbles: true }))
    await settle()
    const dialog = win.document.querySelector('.el-dialog.dzs-dialog')
    assert.ok(dialog, '弹窗没有打开')
    dialog.querySelector('.dzs-dialog__fullscreen')?.dispatchEvent(new win.MouseEvent('click', { bubbles: true }))
    await settle()
    assert.ok(dialog.classList.contains('is-fullscreen'), '全屏按钮未生效')
    dialog.querySelector('.el-dialog__headerbtn')?.dispatchEvent(new win.MouseEvent('click', { bubbles: true }))
    await settle()
    assert.match(win.document.querySelector('.VPContent .demo-status')?.textContent || '', /closed/)
    assert.equal(win.location.pathname, physicalPath, '导航不应跳出当前 HTML')
    assert.equal(win.document.querySelectorAll('script[src], link[rel="stylesheet"]').length, 0)
    for (const style of Array.from(win.document.querySelectorAll('style'))) {
      assert.ok(!/url\(\s*["']?(?:\/|\.\.?\/)/.test(style.textContent), '样式仍含外部字体或图片路径')
    }
    assert.deepEqual(errors, [])
    console.log(`通过：${url.startsWith('file:') ? '单独复制 HTML 后的 file 协议、富文本和搜索' : '任意部署子目录'}；菜单、Markdown、上传、顶部操作栏和弹窗演示正常，无外部模块或字体请求`)
  } finally { await win.happyDOM.close() }
}
