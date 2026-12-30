import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick, reactive, ref } from 'vue'
import { ElInput } from 'element-plus'
import { DzsButton } from '../src/components/dzs-button'
import DzsDirectives from '../src/directives'
import type { DzsHighlightBinding, DzsPhoneFormatOptions } from '../src/directives'
import watermark, { clearWatermark } from '../src/tools/watermark'

const global = { plugins: [DzsDirectives], components: { DzsButton, ElInput } }

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

describe('表单与按钮指令', () => {
  it('挂载时聚焦原生输入框，开关仅在启用时聚焦组件内部输入框', async () => {
    const enabled = ref(false)
    const wrapper = mount(
      {
        setup: () => ({ enabled }),
        template: '<div><input v-dzs-focus /><el-input v-dzs-focus="enabled" /></div>',
      },
      { global, attachTo: document.body },
    )
    const [first, second] = wrapper.findAll('input')
    expect(document.activeElement).toBe(first.element)
    enabled.value = true
    await nextTick()
    expect(document.activeElement).toBe(second.element)
    first.element.focus()
    wrapper.vm.$forceUpdate()
    await nextTick()
    expect(document.activeElement).toBe(first.element)
    wrapper.unmount()
  })

  it.each(['input', 'el-input'])('%s 输入或粘贴时同步格式化的手机号，保留编辑光标', async (tag) => {
    const phone = ref('')
    const wrapper = mount(
      {
        setup: () => ({ phone }),
        template: `<div><${tag} type="tel" v-phone-format v-model="phone" /></div>`,
      },
      { global },
    )
    const input = wrapper.get('input')
    await input.setValue('1381')
    expect(phone.value).toBe('138-1')
    await input.setValue('138 1234-56a78 90')
    expect(phone.value).toBe('138-1234-5678')
    expect(input.element.value).toBe(phone.value)
    input.element.value = '138-12a34-5678'
    input.element.setSelectionRange(7, 7)
    await input.trigger('input')
    expect(input.element.selectionStart).toBe(6)
    expect(input.element.value).toBe('138-1234-5678')
    input.element.setSelectionRange(4, 4)
    input.element.dispatchEvent(
      new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true }),
    )
    expect(input.element.selectionStart).toBe(2)
    await input.setValue('')
    expect(phone.value).toBe('')
    wrapper.unmount()
    input.element.value = '12345'
    input.element.dispatchEvent(new Event('input', { bubbles: true }))
    expect(input.element.value).toBe('12345')
  })

  it.each(['input', 'el-input'])('%s 逐位输入时，回调触发前 v-model 已同步本次显示值', async (tag) => {
    const phone = ref('')
    const raw = ref('')
    const verify = ref(false)
    const callback = vi.fn((digits: string) => {
      raw.value = digits
      return phone.value
    })
    const wrapper = mount(
      {
        setup: () => ({ phone, raw, callback, verify }),
        template: `<div><${tag} type="tel" v-model="phone" v-phone-format="{ callback, verify }" />{{ raw }}</div>`,
      },
      { global },
    )
    const input = wrapper.get('input')
    const type = async (number: string, expected: string) => {
      for (const digit of number) {
        input.element.value += digit
        await input.trigger('input')
        const display = input.element.value
        expect(callback).toHaveLastReturnedWith(display)
        expect(phone.value).toBe(display)
      }
      expect(input.element.value).toBe(expected)
      expect(raw.value).toBe(number)
    }
    await type('13812345678', '138-1234-5678')
    await input.setValue('')
    verify.value = true
    await nextTick()
    await type('01012563251', '010-12563251')
    expect(callback).toHaveBeenCalledTimes(23)
    wrapper.unmount()
  })

  it.each(['input', 'el-input'])('%s 的回调默认接收完整数字，按最新配置校验且不重复触发', async (tag) => {
    const phone = ref('')
    const first = vi.fn()
    const second = vi.fn()
    const options = ref<DzsPhoneFormatOptions>({ callback: first })
    const wrapper = mount(
      {
        setup: () => ({ options, phone }),
        template: `<div><${tag} type="tel" v-model="phone" v-phone-format="options" /></div>`,
      },
      { global },
    )
    const input = wrapper.get('input')
    expect(first).not.toHaveBeenCalled()
    await input.setValue('138 12')
    expect(phone.value).toBe('138-12')
    expect(first.mock.calls).toEqual([['13812']])
    expect(input.element.checkValidity()).toBe(true)
    options.value = { callback: second, verify: true }
    await nextTick()
    expect(input.element.checkValidity()).toBe(false)
    expect(second).not.toHaveBeenCalled()
    await input.setValue('138-1234-5678')
    expect(input.element.checkValidity()).toBe(true)
    await input.setValue('138-1234-567')
    expect(input.element.checkValidity()).toBe(false)
    options.value.verify = false
    await nextTick()
    expect(input.element.checkValidity()).toBe(true)
    await input.setValue('1234567890123')
    await input.setValue('')
    expect(first).toHaveBeenCalledOnce()
    expect(second.mock.calls).toEqual([['13812345678'], [''], ['1234567890123'], ['']])
    wrapper.unmount()
    input.element.dispatchEvent(new Event('input', { bubbles: true }))
    expect(second).toHaveBeenCalledTimes(4)
  })

  it.each([
    ['13812345678', '138-1234-5678', '13812345678'],
    ['01012563251', '010-12563251', '01012563251'],
    ['021-1234567', '021-1234567', '0211234567'],
    ['0755 12345678', '0755-12345678', '075512345678'],
    ['4001234567', '400-123-4567', '4001234567'],
    ['12345678901', '123-4567-8901', ''],
    ['138123456789', '138-1234-56789', ''],
    ['010125632', '010-125632', ''],
    ['400123456', '400-123-456', ''],
    ['40012345678', '400-123-45678', ''],
  ])('开启校验时将 %s 显示为 %s，回调只提供通过校验的号码', async (value, formatted, result) => {
    const callback = vi.fn()
    const wrapper = mount(
      {
        setup: () => ({ callback }),
        template: '<input type="tel" v-phone-format="{ callback, verify: true }" />',
      },
      { global },
    )
    const input = wrapper.get('input')
    await input.setValue(value)
    expect(input.element.value).toBe(formatted)
    expect(callback.mock.calls).toEqual([[result]])
    expect(input.element.checkValidity()).toBe(Boolean(result))
    await input.setValue('')
    expect(callback).toHaveBeenLastCalledWith('')
    expect(input.element.checkValidity()).toBe(true)
    wrapper.unmount()
  })

  it('按钮立即禁用，阻止重复事件，更新间隔并尊重外部禁用状态', async () => {
    vi.useFakeTimers()
    const interval = ref<number>()
    const disabled = ref(false)
    const submit = vi.fn()
    const wrapper = mount(
      {
        setup: () => ({ interval, disabled, submit }),
        template:
          '<dzs-button v-prevent-re-click="interval" :disabled="disabled" @click="submit">提交</dzs-button>',
      },
      { global },
    )
    const button = wrapper.get('button').element
    button.click()
    expect(button.disabled).toBe(true)
    button.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    expect(submit).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(1000)
    expect(button.disabled).toBe(false)
    interval.value = 300
    await nextTick()
    button.click()
    vi.advanceTimersByTime(300)
    expect(button.disabled).toBe(false)
    button.click()
    disabled.value = true
    await nextTick()
    vi.advanceTimersByTime(300)
    expect(button.disabled).toBe(true)
    disabled.value = false
    await nextTick()
    button.click()
    wrapper.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('原生表单的首次提交仍可执行', async () => {
    vi.useFakeTimers()
    const submit = vi.fn()
    const wrapper = mount(
      {
        setup: () => ({ submit }),
        template: '<form @submit.prevent="submit"><button type="submit" v-prevent-re-click>提交</button></form>',
      },
      { global, attachTo: document.body },
    )
    const button = wrapper.get('button').element
    button.click()
    button.click()
    vi.advanceTimersByTime(1)
    expect(submit).toHaveBeenCalledTimes(1)
    expect(button.disabled).toBe(true)
    wrapper.unmount()
  })
})

describe('元素交互与展示指令', () => {
  it('父级内拖动时限制边界，忽略其他指针，禁用、取消和卸载后停止跟踪', async () => {
    const enabled = ref(true)
    const wrapper = mount(
      {
        setup: () => ({ enabled }),
        template:
          '<section><div v-dzs-draggable.parent="enabled" style="transform: scale(1); cursor: grab">拖动</div></section>',
      },
      { global },
    )
    const el = wrapper.get('div').element
    vi.spyOn(wrapper.element, 'getBoundingClientRect').mockReturnValue(new DOMRect(10, 10, 200, 100))
    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue(new DOMRect(20, 20, 50, 30))
    const pointer = (type: string, x: number, pointerId = 1) => {
      const target = type === 'pointerdown' ? el : document
      target.dispatchEvent(
        new PointerEvent(type, { isPrimary: true, pointerId, button: 0, clientX: x, clientY: x }),
      )
    }
    pointer('pointerdown', 20)
    pointer('pointermove', 60)
    expect(el.style.translate).toBe('40px 40px')
    pointer('pointermove', 100, 2)
    expect(el.style.translate).toBe('40px 40px')
    pointer('pointermove', 500)
    expect(el.style.translate).toBe('140px 60px')
    expect(el.style.transform).toBe('scale(1)')
    pointer('pointercancel', 500)
    pointer('pointermove', 10)
    expect(el.style.translate).toBe('140px 60px')
    pointer('pointerdown', 40)
    enabled.value = false
    await nextTick()
    pointer('pointermove', 20)
    expect(el.style.translate).toBe('140px 60px')
    expect(el.style.cursor).toBe('grab')
    enabled.value = true
    await nextTick()
    pointer('pointerdown', 20)
    wrapper.unmount()
    pointer('pointermove', 60)
    expect(el.style.translate || '').toBe('')
  })

  it('尺寸变化返回原生尺寸、内容矩形与元素，使用最新回调并释放观察器', async () => {
    let notify!: ResizeObserverCallback
    const disconnect = vi.fn()
    const observe = vi.fn()
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: ResizeObserverCallback) {
          notify = callback
        }
        observe = observe
        disconnect = disconnect
      },
    )
    const first = vi.fn()
    const second = vi.fn()
    const handler = ref(first)
    const wrapper = mount(
      {
        setup: () => ({ handler }),
        template: '<div v-dzs-resize="handler" />',
      },
      { global },
    )
    const el = wrapper.get('div').element
    const contentRect = new DOMRect(0, 0, 280, 120)
    const resize = () =>
      notify(
        [{ target: el, contentRect, borderBoxSize: [], contentBoxSize: [], devicePixelContentBoxSize: [] }],
        {} as ResizeObserver,
      )
    expect(observe).toHaveBeenCalledWith(el)
    resize()
    expect(first).toHaveBeenCalledWith({
      el,
      contentRect,
      width: 280,
      height: 120,
      clientWidth: el.clientWidth,
      clientHeight: el.clientHeight,
      offsetWidth: el.offsetWidth,
      offsetHeight: el.offsetHeight,
      scrollWidth: el.scrollWidth,
      scrollHeight: el.scrollHeight,
    })
    handler.value = second
    await nextTick()
    resize()
    expect(first).toHaveBeenCalledTimes(1)
    expect(second).toHaveBeenCalledTimes(1)
    wrapper.unmount()
    resize()
    expect(second).toHaveBeenCalledTimes(1)
    expect(disconnect).toHaveBeenCalledOnce()
  })

  it('局部水印只显示单行纯文本，可更新、清空，与页面水印互不干扰', async () => {
    watermark({ watermark_txt: '页面', watermark_rows: 1, watermark_cols: 1 })
    const label = ref('<em>甲</em>\n乙')
    const content = ref('原文')
    const wrapper = mount(
      {
        setup: () => ({ label, content }),
        template:
          '<main><div v-dzs-watermark="label">{{ content }}</div><aside v-dzs-watermark="\'独立\'"/></main>',
      },
      { global, attachTo: document.body },
    )
    const host = wrapper.get('div').element
    expect(host.style.position).toBe('relative')
    expect(wrapper.get('.dzs-watermark').text()).toBe('<em>甲</em> 乙')
    expect(wrapper.find('em').exists()).toBe(false)
    expect(document.querySelector('.mask_div')?.textContent).toBe('页面')
    clearWatermark()
    expect(wrapper.findAll('.dzs-watermark')).toHaveLength(2)
    content.value = '正文变化'
    label.value = '新水印'
    await nextTick()
    expect(wrapper.get('.dzs-watermark').text()).toBe('新水印')
    label.value = ''
    await nextTick()
    expect(host.style.position).toBe('')
    expect(host.textContent).toBe('正文变化')
    expect(wrapper.get('.dzs-watermark').text()).toBe('独立')
    wrapper.unmount()
  })

  it('高亮对象可原地换色、修改关键词，并切回字符串默认色', async () => {
    const settings = reactive({ title: 'vue', background: '#a7f3d0' })
    const options = ref<DzsHighlightBinding>(settings)
    const wrapper = mount(
      {
        setup: () => ({ options }),
        template: '<p v-highlight="options">Vue + VUE</p>',
      },
      { global },
    )
    const colors = () => wrapper.findAll('mark').map((mark) => mark.element.style.backgroundColor)
    expect(colors()).toEqual(['#a7f3d0', '#a7f3d0'])
    const first = wrapper.get('mark').element
    settings.background = 'orange'
    await nextTick()
    expect(wrapper.get('mark').element).toBe(first)
    expect(colors()).toEqual(['orange', 'orange'])
    settings.title = '+'
    await nextTick()
    expect(wrapper.get('mark').text()).toBe('+')
    expect(colors()).toEqual(['orange'])
    options.value = { title: 'vue', background: 'pink' }
    await nextTick()
    expect(colors()).toEqual(['pink', 'pink'])
    options.value = 'vue'
    await nextTick()
    expect(colors()).toEqual(['', ''])
    options.value = { title: '', background: 'yellow' }
    await nextTick()
    expect(colors()).toEqual([])
    expect(wrapper.text()).toBe('Vue + VUE')
    wrapper.unmount()
  })

  it('高亮文字更新时重新匹配，只有背景色变化时保留原有标记', async () => {
    const label = ref('Vue 3')
    const background = ref('pink')
    const wrapper = mount(
      {
        setup: () => ({ label, background }),
        template: '<p v-highlight="{ title: \'vue\', background }">{{ label }}</p>',
      },
      { global },
    )
    const first = wrapper.get('mark').element
    background.value = 'yellow'
    await nextTick()
    expect(wrapper.get('mark').element).toBe(first)
    expect(first.style.backgroundColor).toBe('yellow')
    label.value = 'VUE 与 Vue'
    await nextTick()
    expect(wrapper.findAll('mark').map((node) => node.text())).toEqual(['VUE', 'Vue'])
    label.value = '其他文字'
    await nextTick()
    expect(wrapper.find('mark').exists()).toBe(false)
    expect(wrapper.text()).toBe('其他文字')
    wrapper.unmount()
  })

  it('按字面匹配特殊字符，切换关键词和搜索结果保留子节点与事件', async () => {
    const keyword = ref('a+b')
    const label = ref('A+b aab a+b')
    const click = vi.fn()
    const wrapper = mount(
      {
        setup: () => ({ keyword, label, click }),
        template:
          '<div v-highlight="keyword">{{ label }} <button @click="click">A+B</button><mark>原有</mark></div>',
      },
      { global },
    )
    const button = wrapper.get('button').element
    const matches = () => wrapper.findAll('mark.dzs-highlight').map((node) => node.text())
    expect(matches()).toEqual(['A+b', 'a+b', 'A+B'])
    label.value = '<img> A+B'
    await nextTick()
    expect(matches()).toEqual(['A+B', 'A+B'])
    expect(wrapper.find('img').exists()).toBe(false)
    keyword.value = '<img>'
    await nextTick()
    expect(matches()).toEqual(['<img>'])
    keyword.value = ''
    await nextTick()
    expect(matches()).toEqual([])
    expect(wrapper.get('button').element).toBe(button)
    button.click()
    expect(click).toHaveBeenCalledOnce()
    expect(wrapper.get('mark').text()).toBe('原有')
    expect(wrapper.text()).toContain('<img> A+B')
    wrapper.unmount()
  })
})
