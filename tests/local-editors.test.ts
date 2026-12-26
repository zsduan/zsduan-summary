import { afterEach, expect, it } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { loadMarkdown } from '../src/components/dzs-markdown/runtime'
import { loadTinyMCE } from '../src/components/dzs-editor/runtime'
import { DzsMarkdown } from '../src/components/dzs-markdown'

let cleanup: (() => void) | undefined
afterEach(() => cleanup?.())
it('本地 Markdown 引擎可以渲染标题、代码与公式，不注入 CDN 资源', async () => {
  const editor = await loadMarkdown()
  expect(editor).toBeTruthy()
  const wrapper = mount(editor, { props: {
    modelValue: '# Local Markdown\n\n```js\nconst a = 1\n```\n\n$x^2$',
    externalLink: { markdown_css: false, hljs_js: false, hljs_css: false, hljs_lang: () => '', katex_js: false, katex_css: false },
  } })
  cleanup = () => wrapper.unmount()
  await flushPromises()
  expect(wrapper.find('.v-show-content h1').text()).toBe('Local Markdown')
  expect(wrapper.find('.katex').exists()).toBe(true)
  expect(document.querySelector('script[src*="cdn"]')).toBeNull()
})
it('本地 TinyMCE 核心、中文和免费插件可加载', async () => {
  const tiny = await loadTinyMCE()
  expect(tiny.majorVersion).toBe('7')
  expect(tiny.PluginManager.get('image')).toBeTruthy()
  expect(tiny.PluginManager.get('table')).toBeTruthy()
  expect(document.getElementById('dzs-tinymce-skin')?.textContent).toContain('.tox')
  expect(tiny.ThemeManager.get('dzs-silver-dark')).toBeTypeOf('function')
  const darkSkin = document.getElementById('dzs-tinymce-dark-skin')?.textContent
  expect(darkSkin).toContain('.tox.dzs-tinymce-dark .tox-toolbar')
  expect(darkSkin).toContain('.tox.dzs-tinymce-dark.tox-tinymce-aux')
  expect(darkSkin).toContain('.tox-tinymce.dzs-tinymce-dark{')
  expect(darkSkin).not.toContain('.tox-tinymce{')
})
it('实际 dzs-markdown 示例挂载后显示工具栏和 TypeScript 代码预览', async () => {
  const wrapper = mount(DzsMarkdown, { props: { modelValue: '# dzs-ui Markdown\n\n```ts\nconst message = "Hello Vue 3"\n```', height: '380px' } })
  cleanup = () => wrapper.unmount()
  await flushPromises()
  await flushPromises()
  expect(wrapper.find('.v-note-op').exists()).toBe(true)
  expect(wrapper.find('textarea').exists()).toBe(true)
  expect(wrapper.find('.v-show-content').text()).toContain('Hello Vue 3')
  expect(wrapper.find('.hljs-keyword').exists()).toBe(true)
  expect(wrapper.emitted('error')).toBeUndefined()
})
