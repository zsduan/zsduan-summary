import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { ElSelect, ElSwitch } from 'element-plus'
import { DzsButton } from '../src/components/dzs-button'
import DzsDirectives from '../src/directives'
import ExpandDemo from '../docs/demos/directive-expand-demo.vue'
import VersionDemo from '../docs/demos/directive-version-demo.vue'
import LongpressDemo from '../docs/demos/directive-longpress-demo.vue'

afterEach(() => vi.useRealTimers())
const global = { plugins: [DzsDirectives], components: { DzsButton } }

describe('指令文档交互演示', () => {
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
