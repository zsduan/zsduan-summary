import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { DzsButton } from '../src/components/dzs-button'
import { DzsVerificationCodeInput } from '../src/components/dzs-verification-code-input'
import type { DzsVerificationCodeInputProps } from '../src/components/dzs-verification-code-input'
import Demo from '../docs/demos/verification-code-input-demo.vue'

const wrappers: Array<{ unmount(): void }> = []
function setup(props: DzsVerificationCodeInputProps = {}) {
  const wrapper = mount(DzsVerificationCodeInput, { props: { ...props }, attachTo: document.body })
  wrappers.push(wrapper)
  return wrapper
}
function values(wrapper: ReturnType<typeof setup>) {
  return wrapper.findAll('input').map((input) => input.element.value)
}
async function paste(node: HTMLInputElement, value: string) {
  const event = new Event('paste', { bubbles: true, cancelable: true })
  Object.defineProperty(event, 'clipboardData', { value: { getData: () => value } })
  node.dispatchEvent(event)
  await nextTick()
}
afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount())
  vi.useRealTimers()
})

describe('DzsVerificationCodeInput', () => {
  it('默认四格原生数字输入，逐格聚焦，保留前导零，填满只验证一次', async () => {
    const verifyFun = vi.fn(async () => true)
    const wrapper = setup({ autofocus: true, verifyFun })
    const inputs = wrapper.findAll('input')
    expect(inputs).toHaveLength(4)
    expect(wrapper.find('button, .el-input').exists()).toBe(false)
    expect(inputs[0].attributes()).toMatchObject({
      type: 'tel',
      inputmode: 'numeric',
      autocomplete: 'one-time-code',
    })
    expect(document.activeElement).toBe(inputs[0].element)
    await inputs[0].setValue('a')
    expect(inputs[0].element.value).toBe('')
    expect(wrapper.emitted('change')).toBeUndefined()
    for (const [index, char] of Array.from('0428').entries()) {
      expect(document.activeElement).toBe(inputs[index].element)
      expect(verifyFun).not.toHaveBeenCalled()
      await inputs[index].setValue(char)
    }
    await wrapper.setProps({ modelValue: '0428' })
    expect(verifyFun).toHaveBeenCalledOnce()
    expect(verifyFun).toHaveBeenCalledWith('0428')
    expect(wrapper.emitted('complete')).toEqual([['0428']])
    expect(wrapper.emitted('verify-success')).toEqual([['0428']])
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['0428'])
  })

  it('位数动态限制为 1 到 12，缩短、切换模式及外部回填不触发验证', async () => {
    const verifyFun = vi.fn()
    const wrapper = setup({ modelValue: '01234', length: 6, verifyFun })
    await wrapper.setProps({ length: 1000000 })
    expect(values(wrapper)).toHaveLength(12)
    await wrapper.setProps({ length: 3 })
    expect(values(wrapper)).toEqual(['0', '1', '2'])
    expect(wrapper.emitted('update:modelValue')).toEqual([['012']])
    await wrapper.setProps({ type: 'alphanumeric', modelValue: 'Aa3' })
    expect(values(wrapper)).toEqual(['A', 'a', '3'])
    await wrapper.setProps({ type: 'number' })
    expect(values(wrapper)).toEqual(['3', '', ''])
    await wrapper.setProps({ length: 0 })
    expect(values(wrapper)).toHaveLength(1)
    expect(verifyFun).not.toHaveBeenCalled()
    expect(wrapper.emitted('complete')).toBeUndefined()
  })

  it('支持整串粘贴、自动填充、字母数字混输和输入法组合字符', async () => {
    const wrapper = setup({ type: 'alphanumeric' })
    const inputs = wrapper.findAll('input')
    expect(inputs[0].attributes('type')).toBe('text')
    await paste(inputs[2].element, ' a0-!中B1 ')
    expect(values(wrapper)).toEqual(['a', '0', 'B', '1'])
    expect(wrapper.emitted('change')).toEqual([['a0B1']])
    await inputs[0].setValue('5432')
    expect(values(wrapper)).toEqual(['5', '4', '3', '2'])
    await wrapper.setProps({ type: 'text' })
    wrapper.vm.clear()
    await nextTick()
    inputs[0].element.value = '中'
    inputs[0].element.dispatchEvent(new InputEvent('input', { isComposing: true }))
    expect(wrapper.emitted('change')?.at(-1)).toEqual([''])
    await inputs[0].trigger('compositionend')
    expect(document.activeElement).toBe(inputs[1].element)
    await paste(inputs[1].element, '🙂!1')
    expect(values(wrapper)).toEqual(['中', '🙂', '!', '1'])
    expect(wrapper.emitted('complete')?.at(-1)).toEqual(['中🙂!1'])
  })

  it('支持方向键、空格退格、软键盘删除、修改中间位及清空', async () => {
    const wrapper = setup({ modelValue: '1234' })
    const inputs = wrapper.findAll('input')
    wrapper.vm.focus(2)
    await inputs[2].trigger('keydown', { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(inputs[1].element)
    await inputs[1].trigger('keydown', { key: 'Delete' })
    await wrapper.setProps({ modelValue: '134' })
    expect(values(wrapper)).toEqual(['1', '', '3', '4'])
    await inputs[1].setValue('8')
    expect(wrapper.emitted('complete')).toEqual([['1834']])
    await inputs[2].trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(inputs[3].element)
    await inputs[3].trigger('keydown', { key: 'Backspace' })
    await inputs[3].trigger('keydown', { key: 'Backspace' })
    expect(values(wrapper)).toEqual(['1', '8', '', ''])
    expect(document.activeElement).toBe(inputs[2].element)
    inputs[2].element.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward' }))
    await nextTick()
    expect(values(wrapper)).toEqual(['1', '', '', ''])
    expect(document.activeElement).toBe(inputs[1].element)
    wrapper.vm.blur()
    expect(document.activeElement).not.toBe(inputs[1].element)
    wrapper.vm.clear()
    expect(wrapper.emitted('change')?.at(-1)).toEqual([''])
  })

  it('旧验证结果不会覆盖新码，异常与验证不通过都能通知业务层', async () => {
    let finish!: (result: boolean) => void
    const error = new Error('网络异常')
    const verifyFun = vi
      .fn()
      .mockReturnValueOnce(new Promise<boolean>((resolve) => (finish = resolve)))
      .mockResolvedValueOnce(false)
      .mockRejectedValueOnce(error)
    const wrapper = setup({ verifyFun })
    const first = wrapper.get('input')
    await first.setValue('0001')
    await first.setValue('2')
    finish(true)
    await flushPromises()
    expect(wrapper.emitted('verify-success')).toBeUndefined()
    expect(wrapper.emitted('verify-error')).toEqual([[false]])
    await first.setValue('3')
    await flushPromises()
    expect(wrapper.emitted('verify-error')?.at(-1)).toEqual([error])
  })

  it('底部 DzsButton 默认倒计时 60 秒，期间不重复发送，可切换到右侧并修改时长', async () => {
    vi.useFakeTimers()
    const wrapper = setup({ showSend: true })
    const button = wrapper.getComponent(DzsButton)
    expect(wrapper.classes()).toContain('dzs-verification-code-input--bottom')
    expect(button.text()).toBe('发送验证码')
    await button.trigger('click')
    await nextTick()
    expect(button.text()).toBe('60 秒后重发')
    expect(button.attributes('disabled')).toBeDefined()
    await button.trigger('click')
    expect(wrapper.emitted('send')).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(59000)
    expect(button.text()).toBe('1 秒后重发')
    await vi.advanceTimersByTimeAsync(1000)
    expect(button.attributes('disabled')).toBeUndefined()
    await wrapper.setProps({ sendPosition: 'right', countdown: 3 })
    expect(wrapper.classes()).toContain('dzs-verification-code-input--right')
    await button.trigger('click')
    await nextTick()
    expect(button.text()).toBe('3 秒后重发')
    wrapper.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('等待发送成功才计时，发送失败时可直接重试，卸载后不再启动定时器', async () => {
    vi.useFakeTimers()
    let finish!: () => void
    const error = new Error('发送失败')
    const sendFun = vi
      .fn()
      .mockRejectedValueOnce(error)
      .mockResolvedValueOnce(false)
      .mockImplementation(() => new Promise<void>((resolve) => (finish = resolve)))
    const wrapper = setup({ showSend: true, sendFun, countdown: 2 })
    const button = wrapper.get('button')
    await button.trigger('click')
    await nextTick()
    expect(wrapper.emitted('send-error')).toEqual([[error]])
    await button.trigger('click')
    await nextTick()
    expect(wrapper.emitted('send-error')?.at(-1)).toEqual([false])
    await button.trigger('click')
    expect(button.text()).toBe('发送中')
    await button.trigger('click')
    expect(sendFun).toHaveBeenCalledTimes(3)
    expect(vi.getTimerCount()).toBe(0)
    finish()
    await nextTick()
    await nextTick()
    expect(button.text()).toBe('2 秒后重发')
    await vi.advanceTimersByTimeAsync(2000)
    await button.trigger('click')
    wrapper.unmount()
    finish()
    await nextTick()
    expect(vi.getTimerCount()).toBe(0)
  })

  it.each(['disabled', 'readonly'] as const)('%s 时禁用编辑和发送', async (state) => {
    const wrapper = setup({ [state]: true, modelValue: '0123', showSend: true })
    const input = wrapper.get('input')
    expect(input.attributes(state)).toBeDefined()
    await paste(input.element, '9876')
    await input.trigger('keydown', { key: 'Delete' })
    expect(values(wrapper)).toEqual(['0', '1', '2', '3'])
    expect(wrapper.get('button').attributes('disabled')).toBeDefined()
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('文档示例可验证、调整位数并切换发送按钮位置', async () => {
    vi.useFakeTimers()
    const demo = mount(Demo)
    wrappers.push(demo)
    await demo.get('input').setValue('0428')
    await vi.advanceTimersByTimeAsync(500)
    expect(demo.get('[role=status]').text()).toBe('验证通过')
    await demo.setProps({ configurable: true })
    const controls = demo.findAll('select')
    await controls[0].setValue('12')
    await controls[2].setValue('right')
    expect(demo.findAll('input')).toHaveLength(12)
    expect(demo.find('.dzs-verification-code-input--right').exists()).toBe(true)
  })
})
