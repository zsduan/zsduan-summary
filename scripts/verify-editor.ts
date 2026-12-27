import assert from 'node:assert/strict'
import { gzipSync } from 'node:zlib'
import { build } from 'esbuild'
import { Window } from 'happy-dom'
import type { TinyMCE, Editor } from 'tinymce'

const fixture = process.argv[2]
assert.ok(fixture, '需要已安装 dzs-ui 的消费项目')
const common = { bundle: true, write: false, minify: true, absWorkingDir: fixture } as const
const form = await build({
  ...common,
  format: 'esm',
  splitting: true,
  outdir: 'chunks',
  metafile: true,
  external: ['vue', 'element-plus'],
  stdin: { contents: "export { DzsForm } from 'dzs-ui/dzs-form'", resolveDir: fixture },
})
const staticFiles = new Set<string>()
function collect(path: string) {
  if (staticFiles.has(path)) return
  const chunk = form.metafile.outputs[path]
  staticFiles.add(path)
  for (const item of chunk.imports) if (!item.external && item.kind !== 'dynamic-import') collect(item.path)
  for (const file of Object.keys(chunk.inputs)) {
    assert.doesNotMatch(file, /\/(tinymce|dzs-editor|dzs-markdown|mavon-editor|dzs-upload-file|dzs-upload-img)\//)
  }
}
const entry = Object.entries(form.metafile.outputs).find(([, info]) => info.entryPoint === '<stdin>')
assert.ok(entry)
collect(entry[0])
const initial = Buffer.concat(
  form.outputFiles
    .filter((file) => staticFiles.has(file.path.slice(fixture.length + 1).replaceAll('\\', '/')))
    .map((file) => file.contents),
)
assert.ok(initial.byteLength > 0)
console.log(
  `✓ Form 初始 JS ${initial.byteLength} 字节，gzip ${gzipSync(initial).byteLength} 字节（排除 Vue 和 Element Plus）`,
)

const editor = await build({
  ...common,
  format: 'iife',
  platform: 'browser',
  define: { 'process.env.NODE_ENV': '"production"' },
  stdin: {
    resolveDir: fixture,
    contents: `
      import { createApp, h } from 'vue'
      import { DzsEditor } from 'dzs-ui/dzs-editor'
      const app = createApp({ render: () => h(DzsEditor, {
        modelValue: '<p>dzs-test</p>',
        onReady: editor => { window.testEditor = editor },
        onError: error => { window.testError = String(error) },
      }) })
      app.mount('#app')
    `,
  },
})
assert.ok(!editor.warnings.some((warning) => warning.id === 'ignored-bare-import'))
const win = new Window({
  url: 'https://example.test/',
  settings: {
    disableJavaScriptFileLoading: true,
    disableCSSFileLoading: true,
    timer: { maxIntervalIterations: 1 },
  },
}) as Window & { testError?: string; testEditor?: Editor; tinymce?: TinyMCE }
try {
  win.document.write('<!doctype html><html><body><div id="app"></div></body></html>')
  win.document.close()
  Object.defineProperty(win.document, 'compatMode', { value: 'CSS1Compat' })
  Object.defineProperty(win.HTMLElement.prototype, 'getClientRects', {
    value: () => [new win.DOMRect(0, 0, 200, 50)],
  })
  win.eval(editor.outputFiles[0].text)
  for (let i = 0; i < 100 && !win.testEditor && !win.testError; i++)
    await new Promise((resolve) => setTimeout(resolve, 50))
  assert.ok(!win.testError, String(win.testError))
  assert.ok(win.tinymce, 'TinyMCE 核心未加载')
  assert.ok(win.tinymce.ThemeManager.get('silver'), 'Silver 主题未注册')
  for (const plugin of ['image', 'table', 'link', 'lists', 'save', 'autosave']) {
    assert.ok(win.tinymce.PluginManager.get(plugin), `插件 ${plugin} 未注册`)
  }
  assert.ok(win.document.querySelector('.tox-tinymce'), 'TinyMCE 未挂载')
  assert.match(win.testEditor?.getContent() ?? '', /dzs-test/)
  console.log('✓ 从 tgz 安装并经 esbuild 打包后，TinyMCE 主题、插件、内容回填均正常')
} finally {
  await win.happyDOM.close()
}
