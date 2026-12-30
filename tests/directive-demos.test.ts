import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { ElSelect, ElSwitch } from 'element-plus'
import { DzsButton } from '../src/components/dzs-button'
import DzsDirectives from '../src/directives'
import ExpandDemo from '../docs/demos/directive-expand-demo.vue'
import VersionDemo from '../docs/demos/directive-version-demo.vue'
import LongpressDemo from '../docs/demos/directive-longpress-demo.vue'
import HighlightDemo from '../docs/demos/directive-highlight-demo.vue'
import HighlightColorDemo from '../docs/demos/directive-highlight-color-demo.vue'
import PhoneFormatDemo from '../docs/demos/directive-phone-format-demo.vue'
import PhoneFormatVerifyDemo from '../docs/demos/directive-phone-format-verify-demo.vue'
import PreventReClickDemo from '../docs/demos/directive-prevent-re-click-demo.vue'

afterEach(() => vi.useRealTimers())
const global = { plugins: [DzsDirectives], components: { DzsButton } }

describe('指令文档交互演示', () => {
  it('基础格式化示例同步展示带分隔符的号码和未校验的原始数字', async () => {
    const wrapper = mount(PhoneFormatDemo, { global })
    await wrapper.get('input').setValue('13812')
    expect(wrapper.get('.demo-status').text()).toContain('138-12')
    expect(wrapper.get('.demo-status').text()).toContain('13812')
    wrapper.unmount()
  })
  it('自动校验示例在号码失效时清除上次的回调值', async () => {
    const wrapper = mount(PhoneFormatVerifyDemo, { global })
    const input = wrapper.get('input')
    await input.setValue('01012563251')
    expect(input.element.value).toBe('010-12563251')
    expect(wrapper.text()).toContain('01012563251')
    await input.setValue('400')
    expect(wrapper.text()).toContain('号码不完整')
    expect(wrapper.text()).not.toContain('01012563251')
    await input.setValue('4001234567')
    expect(wrapper.text()).toContain('校验通过')
    expect(wrapper.text()).toContain('4001234567')
    await input.setValue('')
    expect(wrapper.text()).toContain('等待输入')
    wrapper.unmount()
  })
  it('展示搜索结果中的高亮，支持特殊字符、无匹配和清空', async () => {
    const wrapper = mount(HighlightDemo, { global })
    expect(wrapper.findAll('mark')).toHaveLength(3)
    expect(wrapper.get('mark').element.style.backgroundColor).toBe('')
    await wrapper.get('input').setValue('a+b')
    expect(wrapper.get('mark').text()).toBe('a+b')
    await wrapper.get('input').setValue('[无匹配]')
    expect(wrapper.text()).toContain('没有匹配')
    await wrapper.get('input').setValue('')
    expect(wrapper.findAll('li')).toHaveLength(4)
    expect(wrapper.find('mark').exists()).toBe(false)
    wrapper.unmount()
  })
  it('高亮背景自动轮换，支持暂停、恢复和手动选色，卸载后释放定时器', async () => {
    vi.useFakeTimers()
    const wrapper = mount(HighlightColorDemo, { global })
    const colors = () => wrapper.findAll('mark').map((mark) => mark.element.style.backgroundColor)
    const button = wrapper.get('button')
    expect(colors()).toEqual(['#a7f3d0', '#a7f3d0'])
    await vi.advanceTimersByTimeAsync(2000)
    expect(colors()).toEqual(['#bfdbfe', '#bfdbfe'])
    await button.trigger('click')
    await vi.advanceTimersByTimeAsync(2000)
    expect(colors()).toEqual(['#bfdbfe', '#bfdbfe'])
    await button.trigger('click')
    await vi.advanceTimersByTimeAsync(2000)
    expect(colors()).toEqual(['#fecdd3', '#fecdd3'])
    await wrapper.get('input[type="color"]').setValue('#ffcc99')
    await vi.advanceTimersByTimeAsync(2000)
    expect(colors()).toEqual(['#ffcc99', '#ffcc99'])
    wrapper.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
  it('提交次数更新后，示例按钮仍持续禁用两秒', async () => {
    vi.useFakeTimers()
    const wrapper = mount(PreventReClickDemo, { global })
    const button = wrapper.get('button')
    await button.trigger('click')
    await vi.advanceTimersByTimeAsync(1999)
    expect(button.element.disabled).toBe(true)
    expect(wrapper.text()).toContain('已提交 1 次')
    await vi.advanceTimersByTimeAsync(1)
    expect(button.element.disabled).toBe(false)
    wrapper.unmount()
  })
  it('可展开、改变内容并收起', async () => {
    const wrapper = mount(ExpandDemo, { global })
    expect((wrapper.get('.expand-demo__content').element as HTMLElement).style.height).toBe('0px')
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.text()).toContain('已展开')
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.findAll('.expand-demo__content p')).toHaveLength(2)
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.text()).toContain('已收起')
    wrapper.unmount()
  })
  it('可切换版本和开发模式观察显隐', async () => {
    const wrapper = mount(VersionDemo)
    const visibleCount = () => wrapper.findAll('.version-demo__item').filter(item => (item.element as HTMLElement).style.display !== 'none').length
    expect(visibleCount()).toBe(2)
    await wrapper.findComponent(ElSelect).setValue('1.1.0')
    expect(visibleCount()).toBe(3)
    await wrapper.findComponent(ElSwitch).setValue(true)
    expect(visibleCount()).toBe(4)
    wrapper.unmount()
  })
  it('长按后显示触发记录', async () => {
    vi.useFakeTimers()
    const wrapper = mount(LongpressDemo, { global })
    await wrapper.get('button').trigger('pointerdown', { button: 0, pointerType: 'mouse', clientX: 0, clientY: 0 })
    await vi.advanceTimersByTimeAsync(650)
    expect(wrapper.findAll('li')).toHaveLength(1)
    wrapper.unmount()
  })
})
