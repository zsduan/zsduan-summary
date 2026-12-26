import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import { mount } from '@vue/test-utils'
import DzsUI from '../src'
import DemoBlock from '../docs/.vitepress/theme/demo-block.vue'
import ButtonDemo from '../docs/demos/dzs-button-demo.vue'
import ToolsDemo from '../docs/demos/tools-demo.vue'
import ColorDemo from '../docs/demos/color-demo.vue'

afterEach(() => { vi.useRealTimers() })

describe('文档示例展示与代码折叠', () => {
  it('顶部基础导入可以默认展开，其余示例保持默认收起', () => {
    const first = mount(DemoBlock, { props: { defaultOpen: true }, slots: { source: '<pre>import example</pre>' } })
    const next = mount(DemoBlock)
    expect((first.find('details').element as HTMLDetailsElement).open).toBe(true)
    expect(first.find('summary').text()).toContain('收起代码')
    expect((next.find('details').element as HTMLDetailsElement).open).toBe(false)
    first.unmount(); next.unmount()
  })
  it('默认展示效果，源码默认收起，可独立展开和收起', async () => {
    const wrapper = mount(DemoBlock, { slots: { default: '<button>实际效果</button>', source: '<pre><code>source code</code></pre>' } })
    expect(wrapper.find('.demo-block__preview button').text()).toBe('实际效果')
    const details = wrapper.find('details')
    expect((details.element as HTMLDetailsElement).open).toBe(false)
    expect(wrapper.find('summary').text()).toContain('展开代码')
    ;(details.element as HTMLDetailsElement).open = true
    await details.trigger('toggle')
    expect(wrapper.find('summary').text()).toContain('收起代码')
    expect(wrapper.find('.demo-block__source code').text()).toBe('source code')
    ;(details.element as HTMLDetailsElement).open = false
    await details.trigger('toggle')
    expect(wrapper.find('summary').text()).toContain('展开代码')
    wrapper.unmount()
  })
  it('图标示例在代码收起时也能使用，展示左右插槽', async () => {
    const wrapper = mount(DemoBlock, {
      global: { plugins: [DzsUI] },
      slots: { default: () => h(ButtonDemo, { variant: 'icons' }), source: '<pre>icon example</pre>' },
    })
    expect(wrapper.findAll('.demo-block__preview button')).toHaveLength(3)
    expect(wrapper.findAll('.dzs-button-icon-left')).toHaveLength(2)
    expect(wrapper.findAll('.dzs-button-icon-right')).toHaveLength(2)
    await wrapper.find('.demo-block__preview button').trigger('click')
    expect(wrapper.find('.demo-status').text()).toBe('左侧图标 click')
    expect((wrapper.find('details').element as HTMLDetailsElement).open).toBe(false)
    wrapper.unmount()
  })
  it('加载示例触发异步反馈，默认源码折叠不影响交互', async () => {
    vi.useFakeTimers()
    const wrapper = mount(ButtonDemo, { props: { variant: 'loading' }, global: { plugins: [DzsUI] } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('button').text()).toBe('提交中…')
    expect(wrapper.findAll('button')[1].text()).toBe('保留原文字')
    await vi.advanceTimersByTimeAsync(1200)
    expect(wrapper.find('.demo-status').text()).toContain('提交成功')
    wrapper.unmount()
  })
  it('颜色转换与混色展示会随输入更新', async () => {
    const convert = mount(ColorDemo, { props: { variant: 'convert' } })
    await convert.find('input[aria-label="十六进制颜色"]').setValue('#fff')
    expect(convert.find('output').text()).toBe('{"r":255,"g":255,"b":255}')
    const mixed = mount(ColorDemo, { props: { variant: 'mix' } })
    expect(mixed.find('output').text()).toBe('#ecf5ff')
    await mixed.find('input[type="range"]').setValue('0')
    expect(mixed.find('output').text()).toBe('#409eff')
    convert.unmount(); mixed.unmount()
  })
  it('整体导入示例真实调用四个模块并显示结果', async () => {
    vi.useFakeTimers()
    const wrapper = mount(ToolsDemo, { props: { name: 'all' }, global: { plugins: [DzsUI] } })
    await wrapper.find('button').trigger('click')
    await vi.advanceTimersByTimeAsync(300)
    expect(wrapper.text()).toContain('debounce → hello')
    expect(wrapper.text()).toContain('throttle → 120')
    expect(wrapper.text()).toContain('deepClone → dzs-ui')
    expect(wrapper.text()).toContain('generateTheme → #409eff')
    wrapper.unmount()
  })
})
