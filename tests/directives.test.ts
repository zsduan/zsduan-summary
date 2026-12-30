import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, nextTick, ref } from 'vue'
import { autoExpandDirective, debounceDirective, throttleDirective, longpressDirective, createVersionDirective } from '../src/directives'
import type { DzsVersionControlOptions } from '../src/directives'

afterEach(() => vi.useRealTimers())

function mountWithDirectives(template: string, setup: () => Record<string, unknown>, versionOptions: DzsVersionControlOptions = { currentVersion: '2.1.0' }) {
  return mount(defineComponent({ setup, template }), {
    global: { directives: { 'dzs-debounce': debounceDirective, 'dzs-throttle': throttleDirective, 'dzs-auto-expand': autoExpandDirective, longpress: longpressDirective, version: createVersionDirective(versionOptions) } },
  })
}

describe('Vue 3 自定义指令', () => {
  it('内联配置随输入和计数更新，保留定时器、最新回调和节流间隔', async () => {
    vi.useFakeTimers()
    const input = ref(''), count = ref(0)
    const first = vi.fn(), second = vi.fn()
    const callback = ref(first)
    const wrapper = mountWithDirectives(`<div>
      <input v-model="input" v-dzs-debounce="{ time: 150, callback }" />
      <button v-dzs-throttle="{ time: 1000, callback: () => count++ }">{{ count }}</button>
    </div>`, () => ({ input, count, callback }))
    await wrapper.get('input').setValue('orders-123')
    callback.value = second
    for (let i = 0; i < 3; i++) {
      await wrapper.get('button').trigger('click')
      await vi.advanceTimersByTimeAsync(60)
    }
    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledOnce()
    expect(count.value).toBe(1)
    wrapper.unmount()
  })
  it.each(['debounce', 'throttle'])('%s 记录实际监听的事件，支持原地修改和替换对象', async directive => {
    vi.useFakeTimers()
    const calls: string[] = []
    const callback = (e: Event) => calls.push(e.type)
    const config = ref({ time: 0, event: 'click', callback })
    const wrapper = mountWithDirectives(`<button v-dzs-${directive}="config">Run</button>`, () => ({ config }))
    const button = wrapper.get('button')
    const fire = async () => {
      await button.trigger('click')
      await vi.runOnlyPendingTimersAsync()
      await button.trigger('input')
      await vi.runOnlyPendingTimersAsync()
    }
    await fire()
    config.value.event = 'input'
    await nextTick()
    await fire()
    config.value = { time: 0, event: 'input', callback }
    await nextTick()
    await fire()
    expect(calls).toEqual(['click', 'input', 'input'])
    wrapper.unmount()
  })
  it('防抖在最后一次输入后执行一次，并在卸载时清理定时器', async () => {
    vi.useFakeTimers()
    const callback = vi.fn()
    const wrapper = mountWithDirectives('<input v-dzs-debounce="{ time: 200, callback }" />', () => ({ callback }))
    const input = wrapper.get('input')
    await input.setValue('a')
    await input.setValue('ab')
    await vi.advanceTimersByTimeAsync(199)
    expect(callback).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    expect(callback).toHaveBeenCalledOnce()
    await input.setValue('abc')
    wrapper.unmount()
    await vi.advanceTimersByTimeAsync(300)
    expect(callback).toHaveBeenCalledOnce()
  })
  it('节流间隔内只执行第一次回调', async () => {
    vi.useFakeTimers()
    const callback = vi.fn()
    const wrapper = mountWithDirectives('<button v-dzs-throttle="{ time: 500, callback }">Run</button>', () => ({ callback }))
    await wrapper.get('button').trigger('click')
    await wrapper.get('button').trigger('click')
    expect(callback).toHaveBeenCalledOnce()
    await vi.advanceTimersByTimeAsync(500)
    await wrapper.get('button').trigger('click')
    expect(callback).toHaveBeenCalledTimes(2)
  })
  it('长按期间替换内联回调沿用原计时，提前松开或卸载会取消', async () => {
    vi.useFakeTimers()
    const first = vi.fn(), latest = vi.fn()
    const count = ref(0)
    const wrapper = mountWithDirectives('<button v-longpress:300="handler(count)">{{ count }}</button>',
      () => ({ count, handler: (value: number) => () => value ? latest() : first() }))
    const button = wrapper.get('button')
    await button.trigger('pointerdown')
    await vi.advanceTimersByTimeAsync(100)
    count.value++
    await nextTick()
    await vi.advanceTimersByTimeAsync(200)
    expect(first).not.toHaveBeenCalled()
    expect(latest).toHaveBeenCalledOnce()
    await button.trigger('pointerdown')
    await button.trigger('pointerup')
    await vi.advanceTimersByTimeAsync(350)
    await button.trigger('pointerdown')
    wrapper.unmount()
    await vi.advanceTimersByTimeAsync(350)
    expect(latest).toHaveBeenCalledOnce()
  })
  it('长按达到时间后触发，移动超过阈值后取消并在卸载时清理', async () => {
    vi.useFakeTimers()
    const callback = vi.fn()
    const wrapper = mountWithDirectives('<button v-longpress:400="callback">Hold</button>', () => ({ callback }))
    const button = wrapper.get('button')
    const pointerEvent = (type: string, x = 0) => Object.assign(new Event(type), { button: 0, pointerType: 'mouse', clientX: x, clientY: 0 })
    await button.element.dispatchEvent(pointerEvent('pointerdown'))
    await vi.advanceTimersByTimeAsync(399)
    expect(callback).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    expect(callback).toHaveBeenCalledOnce()
    await button.element.dispatchEvent(pointerEvent('pointerdown'))
    await button.element.dispatchEvent(pointerEvent('pointermove', 20))
    await vi.advanceTimersByTimeAsync(500)
    expect(callback).toHaveBeenCalledOnce()
    wrapper.unmount()
  })
  it('自动展开按内容高度设置并在卸载时恢复原样式', async () => {
    const expanded = ref(false)
    const wrapper = mountWithDirectives('<div v-dzs-auto-expand="expanded" style="padding: 12px; margin: 8px 0">content</div>', () => ({ expanded }))
    const element = wrapper.get('div').element as HTMLElement
    Object.defineProperty(element, 'scrollHeight', { configurable: true, value: 120 })
    await nextTick()
    expect(element.style.height).toBe('0px')
    expect(element.style.paddingTop).toBe('0px')
    expect(element.style.paddingBottom).toBe('0px')
    expect(element.style.marginTop).toBe('0px')
    expanded.value = true
    await nextTick()
    expect(element.style.height).toBe('120px')
    expect(element.style.paddingTop).toBe('12px')
    wrapper.unmount()
    expect(element.style.height).toBe('')
  })
  it('版本指令按应用版本显示、隐藏并支持开发模式', async () => {
    const wrapper = mountWithDirectives('<div><p v-version="\'2.2.0\'">new</p><p v-version="\'2.0.0\'">old</p><p v-version="\'2.1.0-alpha.1\'">alpha</p></div>', () => ({}))
    const items = wrapper.findAll('p')
    expect((items[0].element as HTMLElement).style.display).toBe('none')
    expect((items[1].element as HTMLElement).style.display).toBe('')
    expect((items[2].element as HTMLElement).style.display).toBe('none')
    wrapper.unmount()
    const dev = mountWithDirectives('<p v-version="\'9.0.0\'">dev</p>', () => ({}), { currentVersion: '2.1.0', isDev: true })
    expect((dev.get('p').element as HTMLElement).style.display).toBe('')
  })
})
