import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { Editor, RawEditorOptions } from 'tinymce'
import { DzsEditor } from '../src/components/dzs-editor'

const runtime = vi.hoisted(() => ({ init: vi.fn() }))
vi.mock('../src/components/dzs-editor/runtime', async importOriginal => ({
  ...await importOriginal<typeof import('../src/components/dzs-editor/runtime')>(),
  loadTinyMCE: async () => ({ init: runtime.init }),
}))

const wrappers: Array<{ unmount(): void }> = []
afterEach(() => { wrappers.splice(0).forEach(wrapper => wrapper.unmount()); vi.clearAllMocks() })

function setupEngine() {
  const editors: Array<{ content: string; remove: ReturnType<typeof vi.fn> }> = []
  runtime.init.mockImplementation(async (settings: RawEditorOptions) => {
    const handlers = new Map<string, () => void>()
    const state = { content: '', remove: vi.fn() }
    editors.push(state)
    const editor = {
      ui: { registry: { addButton: vi.fn(), addMenuItem: vi.fn() } },
      on: (name: string, handler: () => void) => handlers.set(name, handler),
      getContent: () => state.content,
      setContent: (value: string) => { state.content = value },
      remove: state.remove,
      mode: { set: vi.fn() },
    } as unknown as Editor
    settings.setup?.(editor)
    handlers.get('init')?.()
    return [editor]
  })
  return editors
}

describe('富文本暗色模式', () => {
  it('默认使用浅色，dark 属性为独立实例启用本地暗色配置', async () => {
    setupEngine()
    const light = mount(DzsEditor)
    const dark = mount(DzsEditor, { props: { dark: true } })
    wrappers.push(light, dark)
    await flushPromises()
    const [lightSettings, darkSettings] = runtime.init.mock.calls.map(([settings]) => settings as RawEditorOptions)
    expect(lightSettings.theme).toBeUndefined()
    expect(darkSettings.theme).toBe('dzs-silver-dark')
    expect(darkSettings.skin).toBe(false)
    expect(darkSettings.content_css).toBe(false)
    expect(darkSettings.content_style).toContain('color-scheme:dark')
    expect(light.classes()).not.toContain('dzs-editor--dark')
    expect(dark.classes()).toContain('dzs-editor--dark')
  })

  it('切换主题保留未保存内容，不主动触发保存，并可切回浅色', async () => {
    const editors = setupEngine()
    const wrapper = mount(DzsEditor, { props: { modelValue: '<p>初始内容</p>', autoSave: false } })
    wrappers.push(wrapper)
    await flushPromises()
    editors[0].content = '<p>尚未保存的新内容</p>'
    await wrapper.setProps({ dark: true })
    await flushPromises()
    expect(editors[0].remove).toHaveBeenCalledOnce()
    expect(editors[1].content).toBe('<p>尚未保存的新内容</p>')
    await wrapper.setProps({ dark: false })
    await flushPromises()
    expect(editors[2].content).toBe('<p>尚未保存的新内容</p>')
    expect(wrapper.emitted('save')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('暗色模式覆盖外部皮肤配置，保留自定义正文 CSS', async () => {
    setupEngine()
    const wrapper = mount(DzsEditor, { props: { dark: true, options: {
      skin: 'external', theme: 'external', content_css: '/external.css', content_style: 'p{line-height:2}',
    } } })
    wrappers.push(wrapper)
    await flushPromises()
    const settings = runtime.init.mock.calls[0][0] as RawEditorOptions
    expect(settings.theme).toBe('dzs-silver-dark')
    expect(settings.skin).toBe(false)
    expect(settings.content_css).toBe(false)
    expect(settings.content_style).toContain('p{line-height:2}')
  })
})
