import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { DzsMarkdown } from '../src/components/dzs-markdown'
import { loadMarkdown } from '../src/components/dzs-markdown/runtime'

const wrappers: Array<{ unmount(): void }> = []
beforeAll(() => loadMarkdown())
afterEach(() => wrappers.splice(0).forEach(wrapper => wrapper.unmount()))
async function setup(props: Record<string, unknown> = {}) {
  const wrapper = mount(DzsMarkdown, { props: { modelValue: '# 主题测试\n\n保留编辑内容', ...props } })
  wrappers.push(wrapper)
  await flushPromises()
  await flushPromises()
  return wrapper
}

describe('Markdown 暗色模式与内部目录', () => {
  it('目录默认收起，仍可使用工具栏按钮展开与关闭', async () => {
    const wrapper = await setup()
    const navigation = wrapper.find('.v-note-navigation-wrapper')
    expect(navigation.attributes('style')).toContain('display: none')
    await wrapper.find('.v-right-item .fa-mavon-bars').trigger('click')
    expect(navigation.attributes('style') ?? '').not.toContain('display: none')
    await wrapper.find('.v-note-navigation-close').trigger('click')
    expect(navigation.attributes('style')).toContain('display: none')
  })

  it('兼容原目录配置，显式 navigation 属性优先', async () => {
    const legacy = await setup({ options: { navigation: true } })
    const closed = await setup({ navigation: false, options: { navigation: true } })
    const opened = await setup({ navigation: true })
    expect(legacy.find('.v-note-navigation-wrapper').attributes('style') ?? '').not.toContain('display: none')
    expect(closed.find('.v-note-navigation-wrapper').attributes('style')).toContain('display: none')
    expect(opened.find('.v-note-navigation-wrapper').attributes('style') ?? '').not.toContain('display: none')
  })

  it('切换暗色即时更新背景，保留实例和编辑内容，其他实例不变', async () => {
    const wrapper = await setup({ previewBackground: '#fffbe6' })
    const other = await setup()
    const original = wrapper.find('.v-note-wrapper').element
    await wrapper.find('textarea').setValue('# 已编辑\n\n不会丢失')
    await flushPromises()
    await wrapper.setProps({ dark: true })
    expect(wrapper.classes()).toContain('is-dark')
    expect(other.classes()).not.toContain('is-dark')
    expect(wrapper.find('.v-note-wrapper').element).toBe(original)
    expect(wrapper.find('.v-show-content').attributes('style')).toMatch(/#1f2329|rgb\(31, 35, 41\)/)
    expect(wrapper.find('.v-note-op').attributes('style')).toMatch(/#262a32|rgb\(38, 42, 50\)/)
    expect(wrapper.find('textarea').element.value).toContain('不会丢失')
    await wrapper.setProps({ dark: false })
    expect(wrapper.find('.v-show-content').attributes('style')).toMatch(/#fffbe6|rgb\(255, 251, 230\)/)
    expect(wrapper.find('textarea').element.value).toContain('不会丢失')
    expect(wrapper.emitted('save')).toBeUndefined()
  })
})
