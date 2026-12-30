import { h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { DzsProgress } from '../src/components/dzs-progress'
import ProgressDemo from '../docs/demos/progress-demo.vue'

describe('DzsProgress 原生进度条', () => {
  it('示例中的滑块同步圆环、仪表盘及自定义文字', async () => {
    const demo = mount(ProgressDemo, { props: { variant: 'circle' } })
    await demo.get('input').setValue(80)
    expect(demo.get('strong').text()).toBe('80%')
    expect(demo.findAll('.dzs-progress__arc').map((node) => node.attributes('stroke-dasharray'))).toEqual([
      '80 100',
      '60 100',
    ])
    demo.unmount()
  })

  it('使用原生轨道，限制进度范围并同步无障碍属性', async () => {
    const wrapper = mount(DzsProgress, { props: { percentage: -1 } })
    expect(wrapper.attributes('role')).toBe('progressbar')
    expect(wrapper.attributes('aria-valuenow')).toBe('0')
    expect(wrapper.get('.dzs-progress__track').attributes('style')).toContain('6px')
    expect(wrapper.text()).toBe('0%')
    await wrapper.setProps({ percentage: 148, strokeWidth: 20, textInside: true })
    expect(wrapper.get('.dzs-progress__bar').attributes('style')).toContain('100%')
    expect(wrapper.get('.dzs-progress__bar').text()).toBe('100%')
    await wrapper.setProps({ showText: false })
    expect(wrapper.text()).toBe('')
  })

  it('状态、格式化、动画和自定义颜色可同时设置', async () => {
    const wrapper = mount(DzsProgress, {
      props: {
        percentage: 42,
        status: 'warning',
        color: 'purple',
        duration: 2,
        striped: true,
      },
    })
    expect(wrapper.classes()).toContain('is-warning')
    expect(wrapper.classes()).toContain('is-striped')
    expect(wrapper.find('.dzs-progress__icon').exists()).toBe(true)
    expect(wrapper.attributes('style')).toContain('purple')
    await wrapper.setProps({
      stripedFlow: true,
      indeterminate: true,
      format: (n) => n + ' MB',
      color: (n) => (n > 40 ? 'green' : 'red'),
    })
    expect(wrapper.attributes('aria-valuenow')).toBeUndefined()
    expect(wrapper.attributes('style')).toContain('green')
    expect(wrapper.attributes('style')).toContain('2s')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['is-flowing', 'is-indeterminate']))
    expect(wrapper.text()).toBe('42 MB')
  })

  it('支持无序阈值和等分数组，不修改传入的颜色配置', async () => {
    const color = [
      { color: 'blue', percentage: 90 },
      { color: 'orange', percentage: 40 },
    ]
    const wrapper = mount(DzsProgress, { props: { percentage: 30, color } })
    expect(wrapper.attributes('style')).toContain('orange')
    expect(color[0].percentage).toBe(90)
    await wrapper.setProps({ percentage: 40 })
    expect(wrapper.attributes('style')).toContain('blue')
    await wrapper.setProps({ percentage: 100, color: ['red', 'purple'] })
    expect(wrapper.attributes('style')).toContain('purple')
    await wrapper.setProps({ color: [] })
    expect(wrapper.attributes('style')).not.toContain('purple')
  })

  it('圆形和仪表盘独立计算弧长，文字插槽接收实际百分比', async () => {
    const wrapper = mount(DzsProgress, {
      props: { percentage: 60, type: 'circle', textInside: true, format: () => '格式化' },
      slots: { default: ({ percentage }) => h('b', '完成 ' + percentage) },
    })
    expect(wrapper.get('svg').attributes('width')).toBe('126')
    expect(wrapper.get('g').attributes('stroke-linecap')).toBe('round')
    expect(wrapper.get('.dzs-progress__arc').attributes('stroke-dasharray')).toBe('60 100')
    expect(wrapper.get('b').text()).toBe('完成 60')
    await wrapper.setProps({ type: 'dashboard', width: 100, strokeWidth: 10, strokeLinecap: 'butt' })
    expect(wrapper.get('g').attributes('stroke-linecap')).toBe('butt')
    expect(wrapper.get('.dzs-progress__trail').attributes('stroke-dasharray')).toBe('75 100')
    expect(wrapper.get('.dzs-progress__arc').attributes('stroke-dasharray')).toBe('45 100')
    expect(wrapper.get('circle').attributes('r')).toBe('45')
    await wrapper.setProps({ showText: false, percentage: 0 })
    expect(wrapper.find('b').exists()).toBe(false)
    expect(wrapper.get('.dzs-progress__arc').attributes('opacity')).toBe('0')
  })
})
