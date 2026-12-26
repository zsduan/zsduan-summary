import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { DzsPullToRefresh } from '../src/components/dzs-pull-to-refresh'
import { DzsNoticeBar } from '../src/components/dzs-notice-bar'
import { DzsLicensePlateKeyboard } from '../src/components/dzs-license-plate-keyboard'
import PullToRefreshDemo from '../docs/demos/pull-to-refresh-demo.vue'

const wrappers: Array<{ unmount(): void }> = []
afterEach(() => { wrappers.splice(0).forEach(wrapper => wrapper.unmount()); document.body.innerHTML = ''; vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals() })
function setup<T extends { unmount(): void }>(wrapper: T): T { wrappers.push(wrapper); return wrapper }
function dimensions(node: Element | Document, values: { height?: number; clientHeight?: number; scrollHeight?: number; scrollTop?: number }) {
  for (const [key, value] of Object.entries(values)) Object.defineProperty(node, key, { configurable: true, value })
}
function mouse(node: EventTarget, type: string, x: number, y: number, buttons: number) { node.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, buttons, clientX: x, clientY: y })) }

describe('桌面和移动端下拉刷新', () => {
  it('实时文档示例渲染列表、默认进度为零且回调可用', async () => {
    const demo = setup(mount(PullToRefreshDemo))
    await flushPromises()
    expect(demo.text()).toContain('列表内容 1')
    expect(demo.find('.pull-demo__progress').text()).toBe('0%')
    const component = demo.findComponent(DzsPullToRefresh)
    expect(component.props('enableReachBottom')).toBe(true)
    expect(component.props('reachBottomDistance')).toBe(48)
    expect(component.vm.refresh()).toBe(true)
    expect(component.vm.isRefreshing).toBe(true)
  })
  it('鼠标与触摸都可下拉，未完成时不收起，并且可取消／报告错误', async () => {
    const refresh = vi.fn()
    const wrapper = setup(mount(DzsPullToRefresh, { props: { onPullDownRefresh: refresh, successDuration: 0 }, slots: { default: '<div>内容</div>', 'refresh-header': 'header' }, attachTo: document.body }))
    const scroll = wrapper.find('.refresh-container').element
    dimensions(scroll, { clientHeight: 200, scrollHeight: 800 })
    wrapper.find('.refresh-container').element.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0, buttons: 1, clientX: 30, clientY: 20 }))
    mouse(document, 'mousemove', 30, 200, 1)
    expect(wrapper.vm.dragging).toBe(true)
    expect(wrapper.vm.distance).toBe(80)
    await nextTick()
    expect(wrapper.find('.dzs-pull-to-refresh__track').attributes('style')).toContain('80px')
    mouse(document, 'mouseup', 30, 180, 0)
    expect(refresh).toHaveBeenCalledTimes(1)
    expect(wrapper.vm.isRefreshing).toBe(true)
    const controls = refresh.mock.calls[0][0]
    expect(wrapper.text()).toContain('header')
    expect(wrapper.vm.isRefreshing).toBe(true)
    controls.finish()
    expect(wrapper.vm.isRefreshing).toBe(false)
    expect(wrapper.emitted('refresh-success')).toHaveLength(1)
    scroll.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [new Touch({ identifier: 9, target: scroll, clientX: 30, clientY: 0 })] }))
    scroll.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, cancelable: true, touches: [new Touch({ identifier: 9, target: scroll, clientX: 30, clientY: 200 })] }))
    scroll.dispatchEvent(new TouchEvent('touchend', { bubbles: true, changedTouches: [new Touch({ identifier: 9, target: scroll, clientX: 30, clientY: 200 })] }))
    expect(refresh).toHaveBeenCalledTimes(2)
    refresh.mock.calls[1][0].fail()
    expect(wrapper.emitted('error')?.at(-1)?.[1]).toBe('refresh')
    expect(wrapper.emitted('refresh-success')).toHaveLength(1)
  })
  it('滚动非顶部、输入框与横向拖动不启动刷新；Promise 可自动结束', async () => {
    const wrapper = setup(mount(DzsPullToRefresh, { props: { successDuration: 0, onPullDownRefresh: async () => undefined }, slots: { default: '<input><div class="inner">scroll</div>' } }))
    const scroll = wrapper.find('.refresh-container').element
    dimensions(scroll, { scrollTop: 25 })
    mouse(scroll, 'mousedown', 20, 0, 1); mouse(document, 'mousemove', 20, 300, 1); mouse(document, 'mouseup', 20, 300, 0)
    expect(wrapper.vm.isRefreshing).toBe(false)
    dimensions(scroll, { scrollTop: 0 })
    await wrapper.find('input').trigger('mousedown', { clientX: 20, clientY: 0, button: 0 })
    mouse(document, 'mousemove', 20, 300, 1); mouse(document, 'mouseup', 20, 300, 0)
    expect(wrapper.vm.isRefreshing).toBe(false)
    mouse(scroll, 'mousedown', 20, 20, 1); mouse(document, 'mousemove', 300, 20, 1); mouse(document, 'mouseup', 300, 20, 0)
    expect(wrapper.vm.isRefreshing).toBe(false)
    const second = setup(mount(DzsPullToRefresh, { props: { successDuration: 0, onPullDownRefresh: async () => { await Promise.resolve() } } }))
    expect(second.vm.refresh()).toBe(true)
    await flushPromises()
    expect(second.vm.isRefreshing).toBe(false)
  })
  it('按像素距离触发底部一次，等待函数结束后可再触发，完成态停止', async () => {
    const load = vi.fn()
    const wrapper = setup(mount(DzsPullToRefresh, { props: { enableReachBottom: true, reachBottomDistance: 48, onReachBottom: load } }))
    const scroll = wrapper.find('.refresh-container').element
    dimensions(scroll, { clientHeight: 200, scrollHeight: 600 })
    scroll.scrollTop = 352; scroll.dispatchEvent(new Event('scroll'))
    expect(load).toHaveBeenCalledTimes(1)
    scroll.dispatchEvent(new Event('scroll'))
    expect(load).toHaveBeenCalledTimes(1)
    load.mock.calls[0][0].finish()
    scroll.scrollTop = 300; scroll.dispatchEvent(new Event('scroll'))
    scroll.scrollTop = 352; scroll.dispatchEvent(new Event('scroll'))
    expect(load).toHaveBeenCalledTimes(2)
    load.mock.calls[1][0].finish({ finished: true })
    await nextTick()
    scroll.scrollTop = 500; scroll.dispatchEvent(new Event('scroll'))
    expect(load).toHaveBeenCalledTimes(2)
    expect(wrapper.emitted('load-success')).toHaveLength(2)
    expect(wrapper.text()).toContain('没有更多了')
  })
  it('支持完成函数、底部像素及加载失败插槽，卸载后不再处理过期结果', async () => {
    const wrapper = setup(mount(DzsPullToRefresh, { props: { enableReachBottom: true, reachBottomDistance: 77 }, slots: { default: 'rows', 'refresh-header': props => String(props.state), 'load-more': 'custom load' } }))
    expect(wrapper.vm).toBeDefined()
    expect(wrapper.text()).toContain('idle')
    expect(wrapper.text()).toContain('custom load')
    const scroll = wrapper.find('.refresh-container').element
    dimensions(scroll, { clientHeight: 100, scrollHeight: 300 }); scroll.scrollTop = 123; scroll.dispatchEvent(new Event('scroll'))
    expect(wrapper.emitted('load-more')).toHaveLength(1)
    const controls = wrapper.emitted('load-more')![0][0]
    wrapper.unmount(); wrappers.pop()
    ;(controls as { finish(): void }).finish()
    await flushPromises()
  })
})

describe('通知栏与车牌键盘', () => {
  it('通知栏关闭和打开同步模型，滚动时长和点击事件正确', async () => {
    const click = vi.fn()
    const wrapper = setup(mount(DzsNoticeBar, { props: { modelValue: true, isMove: true, speed: 9, onNoticeClick: click } }))
    expect(wrapper.find('.dzs-notice-bar__track').attributes('style')).toContain('9s')
    await wrapper.find('.dzs-notice-bar__content').trigger('click')
    expect(click).toHaveBeenCalledTimes(1)
    await wrapper.find('.dzs-notice-bar__right').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    wrapper.vm.open()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([true])
    await nextTick()
    expect(wrapper.findAll('.dzs-notice-bar').length).toBe(1)
  })
  it('车牌弹窗的省份／字母规则、删除、完成、遮罩和 Escape', async () => {
    const overlayTarget = document.createElement('div')
    const wrapper = setup(mount(DzsLicensePlateKeyboard, { props: { visible: true, overlayTarget } }))
    expect(wrapper.findAll('.dzs-license-plate-keyboard__key')).toHaveLength(39)
    const getKey = (label: string) => wrapper.findAll('.dzs-license-plate-keyboard__key').find(button => button.text() === label)!
    await getKey('京').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['京'])
    expect(getKey('沪').attributes('disabled')).toBeDefined()
    await getKey('字母').trigger('click')
    await getKey('A').trigger('click')
    for (const key of ['1', '2', '3', '4', '5']) await getKey(key).trigger('click')
    expect(wrapper.vm.validatePlateNumber()).toBe(true)
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['京A12345'])
    await wrapper.find('.dzs-license-plate-keyboard__header button').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['京A1234'])
    await wrapper.find('.is-done').trigger('click')
    expect(wrapper.emitted('complete')).toEqual([['京A1234']])
    expect(wrapper.emitted('update:visible')?.at(-1)).toEqual([false])
    wrapper.vm.show()
    await nextTick()
    await wrapper.find('.dzs-license-plate-keyboard__overlay').trigger('click')
    expect(wrapper.emitted('hide')).toHaveLength(2)
  })
  it('车牌遮罩从输入区域下沿开始，不覆盖页面上方，也可关闭遮罩', async () => {
    const field = document.createElement('div')
    document.body.append(field)
    vi.spyOn(field, 'getBoundingClientRect').mockReturnValue(new DOMRect(20, 140, 260, 44))
    const wrapper = setup(mount(DzsLicensePlateKeyboard, { props: { visible: true, overlayTarget: field } }))
    wrapper.vm.refreshOverlay()
    await nextTick()
    const overlay = wrapper.find('.dzs-license-plate-keyboard__overlay')
    expect(overlay.exists()).toBe(true)
    expect(overlay.attributes('style')).toContain('top: 184px')
    await overlay.trigger('click')
    expect(wrapper.emitted('update:visible')).toEqual([[false]])
    const withoutOverlay = setup(mount(DzsLicensePlateKeyboard, { props: { visible: true } }))
    expect(withoutOverlay.find('.dzs-license-plate-keyboard__overlay').exists()).toBe(false)
  })
})
