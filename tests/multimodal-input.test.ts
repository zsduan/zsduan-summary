import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DOMWrapper, flushPromises, mount } from '@vue/test-utils'
import { h, nextTick, toRaw } from 'vue'
import { DzsMultimodalInput } from '../src/components/dzs-multimodal-input'
import InputDemo from '../docs/demos/multimodal-input-demo.vue'
import CustomDemo from '../docs/demos/multimodal-input-custom-demo.vue'
import type {
  DzsMentionContext,
  DzsMultimodalInputProps,
  DzsMultimodalMessage,
} from '../src/components/dzs-multimodal-input'

const mentions = [
  { label: '搜索', value: 'search' },
  { label: '翻译', value: 'translate' },
]
const wrappers: Array<{ unmount(): void }> = []
function setup(props: DzsMultimodalInputProps = {}) {
  const wrapper = mount(DzsMultimodalInput, { props: { ...props }, attachTo: document.body })
  wrappers.push(wrapper)
  return wrapper
}
async function openMenu(wrapper: ReturnType<typeof setup>, title: string) {
  const trigger = wrapper.get(`button[title="${title}"]`)
  await trigger.trigger('click')
  await vi.waitFor(() => expect(trigger.attributes('aria-expanded')).toBe('true'))
  const menu = document.querySelector<HTMLElement>(
    `.dzs-multimodal-input__menu ul[aria-labelledby="${trigger.attributes('id')}"]`,
  )
  expect(menu?.querySelector('.dzs-multimodal-input__heading')?.textContent).toBe(title)
  return new DOMWrapper(menu!).findAll('[role="menuitem"]')
}
async function chooseFile(wrapper: ReturnType<typeof setup>) {
  const input = wrapper.get('input[type=file]')
  const file = new File(['hello'], 'test.txt', { type: 'text/plain' })
  Object.defineProperty(input.element, 'files', { value: [file], configurable: true })
  await input.trigger('change')
  await flushPromises()
  return file
}
beforeEach(() => {
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:demo')
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
})
afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount())
  document.body.innerHTML = ''
})

describe('DzsMultimodalInput', () => {
  it('示例中的快捷操作、消息回填、停止及自定义选择面板可以联动', async () => {
    const demo = mount(InputDemo, { attachTo: document.body })
    wrappers.push(demo)
    const shortcuts = demo.findAll('.dzs-multimodal-input__top button')
    expect(shortcuts[0].find('svg').exists()).toBe(true)
    expect(shortcuts[1].find('svg').exists()).toBe(true)
    expect(shortcuts[2].find('.dzs-multimodal-input__shortcut-icon').exists()).toBe(false)
    await shortcuts[1].trigger('click')
    expect(demo.get('textarea').element.value).toBe('帮我写一段推广文案，')
    expect(document.activeElement).toBe(demo.get('textarea').element)
    await shortcuts[0].trigger('click')
    expect(demo.get('textarea').element.value).toBe('总结这份文件，')
    await demo.get('[aria-label="发送"]').trigger('click')
    expect(demo.get('.demo-status').text()).toContain('高质量')
    expect(demo.get('textarea').element.value).toBe('')
    await demo.get('[aria-label="停止"]').trigger('click')
    expect(demo.get('.demo-status').text()).toBe('已停止生成')

    const custom = mount(CustomDemo, { attachTo: document.body })
    wrappers.push(custom)
    await custom.get('textarea').setValue('@')
    await flushPromises()
    document.querySelector<HTMLButtonElement>('.dzs-multimodal-input__popup button')!.click()
    await nextTick()
    expect(custom.get('textarea').element.value).toBe('@日程 ')
    await custom.get('input[type=checkbox]').setValue(true)
    await custom.get('.dzs-multimodal-input__actions button').trigger('click')
    expect(custom.get('.demo-status').text()).toContain('已发送 @日程')
  })

  it('异步提供的模型列表和延迟开启的质量选择保留调用方设置', async () => {
    const wrapper = setup({ model: 'b', quality: 'high' })
    await wrapper.setProps({
      models: [
        { label: '文本', value: 'a' },
        { label: '通用', value: 'b' },
      ],
    })
    expect(wrapper.get('[title="选择模型"]').text()).toBe('通用')
    await wrapper.setProps({ showQuality: true })
    expect(wrapper.get('[title="选择强度"]').text()).toBe('高')
  })

  it('上传失败时不发送，移除失败项后可以继续发送文字', async () => {
    const wrapper = setup({
      modelValue: '保留草稿',
      uploadFun: async () => {
        throw new Error('上传失败')
      },
    })
    await chooseFile(wrapper)
    expect(wrapper.emitted('upload-error')).toHaveLength(1)
    wrapper.vm.send()
    expect(wrapper.emitted('send')).toBeUndefined()
    await wrapper.get('[aria-label="移除 test.txt"]').trigger('click')
    wrapper.vm.send()
    expect(wrapper.emitted<[DzsMultimodalMessage]>('send')?.[0][0].text).toBe('保留草稿')
  })

  it('多行输入、字数限制、回填和三种字数显示策略', async () => {
    const wrapper = setup({ maxLength: 10 })
    const input = wrapper.get('textarea')
    const count = () => wrapper.find('.dzs-multimodal-input__count')
    await input.setValue('一二三\n四五六')
    expect(count().exists()).toBe(false)
    await input.setValue('一二三\n四五六七')
    expect(count().text()).toBe('8/10')
    await input.setValue('1234567891011')
    expect(input.element.value).toBe('1234567891')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['1234567891'])
    await wrapper.setProps({ showWordLimit: false })
    expect(count().exists()).toBe(false)
    await wrapper.setProps({ modelValue: '新值', showWordLimit: true })
    expect(count().text()).toBe('2/10')
    await wrapper.setProps({ showWordLimit: 'auto', wordLimitThreshold: 20 })
    expect(count().exists()).toBe(true)
    wrapper.vm.clear()
    await nextTick()
    expect(input.element.value).toBe('')
    expect(count().exists()).toBe(false)
  })

  it('模型、质量联动，切换到无质量的模型时移除选择', async () => {
    const wrapper = setup({
      models: [
        { value: 'a', label: '通用', description: '用于日常问答' },
        { value: 'b', label: '快速', qualities: ['low'] },
        { value: 'c', label: '文本', qualities: [] },
      ],
    })
    const tools = wrapper.get('.dzs-multimodal-input__tools')
    expect(tools.element.firstElementChild?.querySelector('.dzs-multimodal-input__add')).toBeTruthy()
    expect(tools.findAll('button').map((button) => button.text())).toEqual(['通用'])
    await wrapper.setProps({ showQuality: true })
    expect(tools.findAll('button').map((button) => button.text())).toEqual(['通用', '低'])
    const quality = await openMenu(wrapper, '选择强度')
    expect(quality.map((item) => item.text())).toEqual(['低', '中', '高', '超高'])
    expect(quality.map((item) => item.findAll('.is-lit').length)).toEqual([1, 2, 3, 4])
    await quality[3].trigger('click')
    expect(tools.get('[title="选择强度"]').text()).toBe('超高')
    expect(wrapper.emitted('update:quality')?.at(-1)).toEqual(['ultra'])
    const model = await openMenu(wrapper, '选择模型')
    expect(model[0].get('small').text()).toBe('用于日常问答')
    expect(model[0].attributes('aria-current')).toBe('true')
    await model[1].trigger('click')
    expect(wrapper.emitted('update:model')?.at(-1)).toEqual(['b'])
    expect(tools.get('[title="选择强度"]').text()).toBe('低')
    await wrapper.get('textarea').setValue('你好')
    await wrapper.get('[aria-label="发送"]').trigger('click')
    expect(wrapper.emitted('send')?.[0]).toEqual([{ text: '你好', model: 'b', quality: 'low', files: [] }])
    const reopened = await openMenu(wrapper, '选择模型')
    expect(reopened[1].attributes('aria-current')).toBe('true')
    await reopened[2].trigger('keydown', { key: 'Enter', code: 'Enter' })
    expect(tools.get('[title="选择模型"]').text()).toBe('文本')
    expect(tools.find('[title="选择强度"]').exists()).toBe(false)
    expect(wrapper.emitted('update:quality')?.at(-1)).toEqual([undefined])
  })

  it('发送与停止互斥，选词与换行不发送，可隐藏发送并调用实例方法', async () => {
    const wrapper = setup()
    const input = wrapper.get('textarea')
    expect(wrapper.get('[aria-label="发送"]').attributes('disabled')).toBeDefined()
    await input.setValue('你好')
    await input.trigger('keydown', { key: 'Enter', isComposing: true })
    await input.trigger('keydown', { key: 'Enter', shiftKey: true })
    expect(wrapper.emitted('send')).toBeUndefined()
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('send')).toHaveLength(1)
    await wrapper.setProps({ showStop: true })
    expect(wrapper.find('[aria-label="发送"]').exists()).toBe(false)
    wrapper.vm.send()
    await wrapper.get('[aria-label="停止"]').trigger('click')
    expect(wrapper.emitted('stop')).toHaveLength(1)
    await wrapper.setProps({ showStop: false, showSend: false })
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('send')).toHaveLength(1)
    wrapper.vm.send()
    expect(wrapper.emitted('send')).toHaveLength(2)
    await wrapper.setProps({ disabled: true })
    wrapper.vm.send()
    expect(wrapper.emitted('send')).toHaveLength(2)
  })

  it('快捷方式支持自定义图标，回填默认文案时遵守字数限制和禁用状态', async () => {
    const wrapper = setup()
    expect(wrapper.find('.dzs-multimodal-input__top').exists()).toBe(false)
    await wrapper.setProps({
      shortcuts: [{ label: '帮我翻译', icon: () => h('svg', { class: 'translate-icon' }) }],
      maxLength: 3,
      disabled: true,
    })
    const button = wrapper.get('.dzs-multimodal-input__shortcut')
    expect(button.find('[aria-hidden="true"] .translate-icon').exists()).toBe(true)
    expect(button.attributes('disabled')).toBeDefined()
    await button.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper.setProps({ disabled: false })
    await button.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['帮我翻']])
    expect(wrapper.emitted('send')).toBeUndefined()
  })

  it('顶部插槽优先于内置快捷方式，支持左右操作和自定义发送图标', async () => {
    const wrapper = mount(DzsMultimodalInput, {
      props: { modelValue: '草稿', shortcuts: [{ label: '内置操作' }] },
      slots: {
        top: '快捷方式',
        left: '左侧',
        'send-icon': '图标',
        'after-send': '后置',
        'before-send': ({ send, canSend }) => h('button', { disabled: !canSend, onClick: send }, '前置'),
      },
    })
    wrappers.push(wrapper)
    expect(wrapper.text()).not.toContain('内置操作')
    expect(wrapper.text()).toMatch(/快捷方式.*左侧.*前置.*图标.*后置/s)
    await wrapper.get('.dzs-multimodal-input__actions button').trigger('click')
    expect(wrapper.emitted('send')).toHaveLength(1)
  })

  it('@ 支持键盘选取、过滤、点击选取和取消，保留普通文本', async () => {
    const wrapper = setup({ mentions })
    const input = wrapper.get('textarea')
    await input.setValue('请@')
    await flushPromises()
    expect(document.querySelectorAll('[role=option]')).toHaveLength(2)
    await input.trigger('keydown', { key: 'ArrowDown' })
    await input.trigger('keydown', { key: 'Enter' })
    expect(input.element.value).toBe('请@翻译 ')
    expect(wrapper.emitted('mention-select')?.[0]).toEqual([mentions[1]])
    expect(wrapper.emitted('send')).toBeUndefined()
    await input.setValue('@se')
    await flushPromises()
    expect(document.querySelectorAll('[role=option]')).toHaveLength(1)
    document.querySelector<HTMLButtonElement>('[role=option]')!.click()
    await nextTick()
    expect(input.element.value).toBe('@搜索 ')
    await input.setValue('@')
    await input.trigger('keydown', { key: 'Escape' })
    await input.setValue('@search')
    expect(document.querySelector('[role=option]')).toBeNull()
    expect(input.element.value).toBe('@search')
  })

  it('通过事件接管 @ 选择，保护光标之后的文本并忽略旧回调', async () => {
    const wrapper = setup({ maxLength: 9 })
    const input = wrapper.get('textarea')
    await input.setValue('请@')
    const contexts = () => wrapper.emitted<[DzsMentionContext]>('mention')!
    const stale = contexts()[0][0]
    input.element.value = '请@se这段'
    input.element.setSelectionRange(4, 4)
    await input.trigger('input')
    const context = contexts().at(-1)![0]
    expect(context.keyword).toBe('se')
    stale.select(mentions[1])
    context.select(mentions[0])
    await nextTick()
    expect(input.element.value).toBe('请@搜索 这段')
    expect(input.element.selectionStart).toBe(5)
    expect(document.querySelector('[role=listbox]')).toBeNull()
  })

  it('加号直接打开文件选择，未给上传配置时可只发送本地附件', async () => {
    const wrapper = setup()
    const click = vi.spyOn(wrapper.get('input[type=file]').element as HTMLInputElement, 'click')
    await wrapper.get('.dzs-multimodal-input__add').trigger('click')
    expect(click).toHaveBeenCalledOnce()
    const file = await chooseFile(wrapper)
    expect(toRaw(wrapper.vm.getFiles()[0].raw)).toBe(file)
    wrapper.vm.send()
    expect(toRaw(wrapper.emitted<[DzsMultimodalMessage]>('send')?.[0][0].files[0].raw)).toBe(file)
    await wrapper.get('[aria-label="移除 test.txt"]').trigger('click')
    expect(wrapper.vm.getFiles()).toHaveLength(0)
  })

  it('自定义异步上传优先，完成前不可发送，移除后迟到的结果失效', async () => {
    let resolve!: (url: string) => void
    const uploadFun = vi.fn(
      () =>
        new Promise<string>((done) => {
          resolve = done
        }),
    )
    const wrapper = setup({ uploadFun, action: '/unused' })
    await chooseFile(wrapper)
    expect(uploadFun).toHaveBeenCalledOnce()
    wrapper.vm.send()
    expect(wrapper.emitted('send')).toBeUndefined()
    resolve('/files/test.txt')
    await flushPromises()
    wrapper.vm.send()
    expect(wrapper.emitted<[DzsMultimodalMessage]>('send')?.[0][0].files[0].url).toBe('/files/test.txt')
    await chooseFile(wrapper)
    wrapper.vm.clear()
    resolve('/files/late.txt')
    await flushPromises()
    expect(wrapper.emitted('upload-success')).toHaveLength(1)
    expect(wrapper.vm.getFiles()).toHaveLength(0)
  })

  it('提供 action 后自动向指定地址上传文件', async () => {
    const open = vi.spyOn(XMLHttpRequest.prototype, 'open').mockImplementation(() => {})
    const send = vi.spyOn(XMLHttpRequest.prototype, 'send').mockImplementation(() => {})
    const wrapper = setup({ action: '/api/upload' })
    await chooseFile(wrapper)
    expect(open.mock.calls[0][1]).toBe('/api/upload')
    expect(send.mock.calls[0][0]).toBeInstanceOf(FormData)
    expect(wrapper.text()).toContain('上传中')
    wrapper.vm.send()
    expect(wrapper.emitted('send')).toBeUndefined()
    const xhr = send.mock.contexts[0] as XMLHttpRequest
    Object.defineProperties(xhr, { status: { value: 200 }, responseText: { value: '{"url":"/ok.txt"}' } })
    xhr.dispatchEvent(new Event('load'))
    await nextTick()
    wrapper.vm.send()
    expect(wrapper.emitted<[DzsMultimodalMessage]>('send')?.[0][0].files[0].url).toBe('/ok.txt')
  })
})
