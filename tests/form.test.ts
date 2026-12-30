import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { ElForm, ElInput, ElMessageBox, ElSelect, ElSwitch } from 'element-plus'
import { DzsForm } from '../src/components/dzs-form'
import type { DzsFormData, DzsFormOptions, DzsFormProps } from '../src/components/dzs-form'
import { cloneValue, getPath, normalizeData, setPath } from '../src/components/dzs-form/path'
import { deepClone } from '../src/tools/deep-clone'
import { clearClipboard, readClipboard, saveClipboard, simpleHash } from '../src/components/dzs-form/tool'

const wrappers: Array<{ unmount(): void }> = []
afterEach(() => { wrappers.splice(0).forEach(wrapper => wrapper.unmount()); document.body.innerHTML = ''; clearClipboard(); localStorage.clear(); vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals() })
function form(options: DzsFormOptions, value: DzsFormData = {}, props: Partial<DzsFormProps> = {}) {
  const wrapper = mount(DzsForm, { props: { options, modelValue: value, copyAndPaste: false, antiShakeTime: 0, ...props }, attachTo: document.body })
  wrappers.push(wrapper)
  return wrapper
}

describe('融合表单的嵌套字段', () => {
  it('复用 tools 深拷贝；Date 复制，File/Blob 保持可用实例', () => {
    expect(cloneValue).toBe(deepClone)
    const file = new File(['hello'], 'a.txt', { type: 'text/plain' })
    const source = { profile: { name: '张三' }, date: new Date('2026-12-01'), file }
    const copied = cloneValue(source)
    expect(copied.profile).not.toBe(source.profile)
    expect(copied.date).not.toBe(source.date)
    expect(copied.date.getTime()).toBe(source.date.getTime())
    expect(copied.file).toBe(file)
    expect(copied.file.size).toBe(5)
  })
  it('支持普通、点路径、数组下标和旧平铺对象，拒绝危险路径', () => {
    const data = normalizeData({ 'user.profile.name': '张三', user: { id: 9 } })
    setPath(data, 'contacts[0].phone', '13800000000')
    expect(data).toEqual({ user: { profile: { name: '张三' }, id: 9 }, contacts: [{ phone: '13800000000' }] })
    expect(getPath(data, 'contacts.0.phone')).toBe('13800000000')
    expect(getPath(data, 'absent.path.name')).toBeUndefined()
    expect(() => setPath(data, '__proto__.polluted', true)).toThrow()
    expect(({} as Record<string, unknown>).polluted).toBeUndefined()
  })
  it('value 优先于默认值，空字符串、0、false、数组均保留，编辑不改原对象', async () => {
    const source = { id: 7, user: { profile: { name: '', age: 0, enabled: false }, meta: '保留' }, tags: ['ts'] }
    const wrapper = form({ formItem: [
      { key: 'user.profile.name', type: 'input', defaultValue: '默认姓名' },
      { key: 'user.profile.age', type: 'number', defaultValue: 99 },
      { key: 'user.profile.enabled', type: 'switch', defaultValue: true },
      { key: 'tags', type: 'select', props: { multiple: true }, defaultValue: ['vue'] },
    ] }, source)
    expect(wrapper.vm.getFieldValue('user.profile.name')).toBe('')
    expect(wrapper.vm.getFieldValue('user.profile.age')).toBe(0)
    expect(wrapper.vm.getFieldValue('user.profile.enabled')).toBe(false)
    expect(wrapper.findComponent(ElSelect).props('modelValue')).toEqual(['ts'])
    await wrapper.findComponent(ElInput).find('input').setValue('新姓名')
    expect(wrapper.vm.getSubmitData()).toEqual({ ...source, user: { profile: { name: '新姓名', age: 0, enabled: false }, meta: '保留' } })
    expect(source.user.profile.name).toBe('')
    expect(wrapper.emitted('change')).toEqual([[{ key: 'user.profile.name', value: '新姓名' }]])
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
  })
  it('编辑只替换变更路径，保留未改分支，连续更新不丢值且不污染重置基线', async () => {
    const source = { users: [{ name: 'A' }, { name: 'B' }], extra: { rows: [1, 2] } }
    const wrapper = form({ formItem: [{ key: 'users[0].name' }, { key: 'users.1.name' }] }, source)
    wrapper.vm.setFieldValue('users[0].name', 'C')
    const first = wrapper.emitted<[typeof source]>('update:modelValue')![0][0]
    expect(first.users).not.toBe(source.users)
    expect(first.users[0]).not.toBe(source.users[0])
    expect(first.users[1]).toBe(source.users[1])
    expect(first.extra).toBe(source.extra)
    wrapper.vm.setFieldValue('users.1.name', 'D')
    const second = wrapper.emitted<[typeof source]>('update:modelValue')![1][0]
    expect(first.users[1].name).toBe('B')
    expect(second.users).toEqual([{ name: 'C' }, { name: 'D' }])
    await wrapper.setProps({ modelValue: second })
    await wrapper.vm.onReset()
    expect(wrapper.vm.getFormData()).toEqual(source)
    expect(source.users[0].name).toBe('A')
  })
  it('重置恢复接口回填基线；空对象回填能清空，并保留默认值', async () => {
    const wrapper = form({ formItem: [{ key: 'user.profile.name', type: 'input', defaultValue: '默认' }, { key: 'count', type: 'number', defaultValue: 0 }] })
    wrapper.vm.setFormData({ id: 22, user: { profile: { name: '接口数据' } } })
    wrapper.vm.setFieldValue('user.profile.name', '已修改')
    await wrapper.vm.clearForm()
    expect(wrapper.vm.getFieldValue('user.profile.name')).toBe('接口数据')
    expect(wrapper.vm.getFieldValue('id')).toBe(22)
    wrapper.vm.setFormData({ user: { profile: { name: '补丁' } } }, { merge: true, resetBaseline: false })
    await wrapper.vm.onReset()
    expect(wrapper.vm.getFieldValue('user.profile.name')).toBe('接口数据')
    wrapper.vm.setFormData({})
    expect(wrapper.vm.getFormData()).toEqual({ user: { profile: { name: '默认' } }, count: 0 })
  })
  it('外部模型更新重置基线，返回原生表单实例', async () => {
    const wrapper = form({ formItem: [{ key: 'profile.name', type: 'input' }] }, { profile: { name: '旧模型' } }, { modelValue: { profile: { name: '默认模型' } } })
    expect(wrapper.vm.getFieldValue('profile.name')).toBe('默认模型')
    await wrapper.setProps({ modelValue: { profile: { name: '新记录' } } })
    wrapper.vm.setFieldValue('profile.name', '编辑')
    await wrapper.vm.clearForm()
    expect(wrapper.vm.getFieldValue('profile.name')).toBe('新记录')
    expect(typeof wrapper.vm.getFormMethod()?.validate).toBe('function')
  })
})

describe('表单校验、融合功能与布局', () => {
  it('输入取消在途校验后，嵌套字段保留焦点与光标位置', async () => {
    let finish!: () => void
    const wrapper = form({
      formProps: { validateOnRuleChange: false },
      formItem: [{ key: 'profile.name', props: { validateEvent: false }, rules: [{
        asyncValidator: () => new Promise<void>(resolve => { finish = resolve }),
      }] }],
    }, { profile: { name: 'AC' } })
    const pending = wrapper.vm.onSubmit()
    await flushPromises()
    const input = wrapper.get<HTMLInputElement>('input')
    input.element.focus()
    input.element.value = 'ABC'
    input.element.setSelectionRange(2, 2)
    await input.trigger('input')
    await flushPromises()
    finish()
    await expect(pending).rejects.toMatchObject({ code: 499 })
    const current = wrapper.get<HTMLInputElement>('input').element
    expect(document.activeElement === current).toBe(true)
    expect(current.selectionStart).toBe(2)
    expect(current.value).toBe('ABC')
  })
  it.each(['换记录', '重置', '新校验成功', '新校验失败'])('%s后，旧校验不能写入错误或清除当前错误', async action => {
    let finishOld!: () => void
    const alice = { id: 2, name: 'Alice' }
    const bob = { id: 1, name: 'Bob' }
    const wrapper = form({
      formProps: { validateOnRuleChange: false },
      formItem: [{ key: 'name', props: { validateEvent: false }, rules: [{
        asyncValidator: (_rule, value) => {
          if (value === 'Bob') return new Promise<void>((resolve, reject) => {
            finishOld = () => action === '新校验失败' ? resolve() : reject(new Error('Bob 的错误'))
          })
          return action === '新校验失败' ? Promise.reject(new Error('Alice 的错误')) : Promise.resolve()
        },
      }] }],
    }, action === '重置' ? alice : bob)
    if (action === '重置') wrapper.vm.setFieldValue('name', 'Bob')
    const pending = wrapper.vm.onSubmit()
    await flushPromises()
    if (action === '重置') await wrapper.vm.onReset()
    else await wrapper.setProps({ modelValue: alice })
    if (action === '新校验成功') await expect(wrapper.vm.onSubmit()).resolves.toEqual(alice)
    if (action === '新校验失败') await expect(wrapper.vm.onSubmit()).rejects.toMatchObject({ code: -1 })
    finishOld()
    await expect(pending).rejects.toMatchObject({ code: 499 })
    await flushPromises()
    const field = wrapper.vm.getFormMethod()?.getField('name')
    expect(field?.validateState).toBe(action === '新校验失败' ? 'error' : action === '新校验成功' ? 'success' : '')
    expect(field?.validateMessage).toBe(action === '新校验失败' ? 'Alice 的错误' : '')
    expect(wrapper.vm.getFormData()).toEqual(alice)
    expect(wrapper.emitted('submit')).toEqual(action === '新校验成功' ? [[alice]] : undefined)
  })
  it.each(['编辑', '换记录', '换规则', '取消', '重置', '改回原值'])('%s后不再发出迟到的提交和搜索，允许立即重试', async action => {
    let release!: () => void
    const validate = vi.fn((_rule: unknown, _value: unknown) => new Promise<void>(resolve => { release = resolve }))
    const options: DzsFormOptions = {
      formProps: { validateOnRuleChange: false },
      formItem: [{ key: 'name', props: { validateEvent: false }, rules: [{ asyncValidator: validate }] }],
    }
    const alice = { id: 1, name: 'Alice' }
    const wrapper = form(options, alice, { antiShakeTime: 1000 })
    const pending = wrapper.vm.onSubmit('search')
    await flushPromises()
    expect(validate).toHaveBeenCalledOnce()
    expect(validate.mock.calls[0][1]).toBe('Alice')
    const releaseAlice = release
    if (action === '编辑') wrapper.vm.setFieldValue('name', '')
    if (action === '换记录') await wrapper.setProps({ modelValue: { id: 2, name: 'Bob' } })
    if (action === '换规则') await wrapper.setProps({ options: { formItem: [{ key: 'name', rules: [{ required: true }] }] } })
    if (action === '取消') await wrapper.vm.onCancel()
    if (action === '重置') await wrapper.vm.onReset()
    if (action === '改回原值') {
      wrapper.vm.setFieldValue('name', 'Bob')
      wrapper.vm.setFieldValue('name', 'Alice')
    }
    expect(validate).toHaveBeenCalledOnce()
    releaseAlice()
    await expect(pending).rejects.toMatchObject({ code: 499 })
    expect(wrapper.emitted('submit')).toBeUndefined()
    expect(wrapper.emitted('search')).toBeUndefined()
    validate.mockResolvedValue(undefined)
    wrapper.vm.setFormData(alice)
    await expect(wrapper.vm.onSubmit('search')).resolves.toEqual(alice)
    expect(wrapper.emitted('submit')).toEqual([[alice]])
    expect(wrapper.emitted('search')).toEqual([[alice]])
  })
  it('旧请求结束不解锁新校验，按钮取消不显示过期错误', async () => {
    const finish: Array<() => void> = []
    const wrapper = form({
      formProps: { validateOnRuleChange: false },
      formItem: [{ key: 'name', rules: [{ asyncValidator: () => new Promise<void>(resolve => finish.push(resolve)) }] }],
    }, { name: 'Alice' })
    await wrapper.get('button.dzs-button-primary').trigger('click')
    await flushPromises()
    await wrapper.vm.onCancel()
    const next = wrapper.vm.onSubmit()
    await flushPromises()
    expect(finish).toHaveLength(2)
    finish[0]()
    await flushPromises()
    expect(wrapper.emitted('error')).toBeUndefined()
    expect(wrapper.emitted('submit')).toBeUndefined()
    await expect(wrapper.vm.onSubmit()).rejects.toMatchObject({ code: 429 })
    finish[1]()
    await next
    expect(wrapper.emitted('submit')).toHaveLength(1)
  })
  it('嵌套校验失败不提交，修复后可立即提交；isNull 排除真实子路径', async () => {
    const wrapper = form({ formItem: [
      { key: 'id', isHidden: true, rules: [{ required: true }] },
      { key: 'user.profile.name', type: 'input', rules: [{ required: true, message: '姓名必填' }] },
      { key: 'helper.code', type: 'input', isNull: true },
    ] }, { user: { profile: { name: '' }, metadata: '保留' }, helper: { code: '123', sibling: '保留' } }, { antiShakeTime: 1000 })
    await expect(wrapper.vm.onSubmit()).rejects.toMatchObject({ code: -1, msg: '请完善表单信息' })
    expect(wrapper.emitted('submit')).toBeUndefined()
    wrapper.vm.setFieldValue('user.profile.name', '新值')
    const data = await wrapper.vm.onSubmit()
    expect(getPath(data, 'user.profile.name')).toBe('新值')
    expect(getPath(data, 'helper.code')).toBeUndefined()
    expect(getPath(data, 'helper.sibling')).toBe('保留')
    expect(wrapper.emitted('submit')).toHaveLength(1)
    await expect(wrapper.vm.onSubmit()).rejects.toMatchObject({ code: 429 })
  })
  it('隐藏的同 key 配置不会覆盖可见项校验，动态配置不丢编辑值', async () => {
    const options: DzsFormOptions = { formItem: [
      { key: 'content', type: 'input', rules: [{ required: true, message: '可见项必填' }] },
      { key: 'content', type: 'textarea', isHidden: true },
    ] }
    const wrapper = form(options)
    await expect(wrapper.vm.onSubmit()).rejects.toMatchObject({ code: -1 })
    wrapper.vm.setFieldValue('content', '保留编辑内容')
    await wrapper.setProps({ options: { formItem: [{ key: 'content', type: 'textarea', props: { rows: 5 } }, { key: 'newField', type: 'number', defaultValue: 0 }] } })
    expect(wrapper.vm.getFieldValue('content')).toBe('保留编辑内容')
    expect(wrapper.vm.getFieldValue('newField')).toBe(0)
    await expect(wrapper.vm.onSubmit()).resolves.toMatchObject({ content: '保留编辑内容' })
  })
  it('details 显示选项标签与数字开关文案，零值不变空，不允许用户输入', () => {
    const wrapper = form({ formItem: [
      { key: 'gender', type: 'radio', children: [{ label: '选项零', value: 0 }] },
      { key: 'enabled', type: 'switch', props: { activeValue: 1, inactiveValue: 0, activeText: '启用', inactiveText: '停用' } },
      { key: 'tags', type: 'checkbox', children: [{ label: 'TypeScript', value: 'ts' }] },
    ] }, { gender: 0, enabled: 0, tags: ['ts'] }, { status: 'details' })
    expect(wrapper.text()).toContain('选项零')
    expect(wrapper.text()).toContain('停用')
    expect(wrapper.text()).toContain('TypeScript')
    expect(wrapper.findComponent(ElSwitch).exists()).toBe(false)
  })
  it('搜索发出原 onSubmit/onSearch 一次；响应式变化不重置数据，卸载释放观察器', async () => {
    let resize: ResizeObserverCallback | undefined
    const disconnect = vi.fn()
    vi.stubGlobal('ResizeObserver', class { constructor(callback: ResizeObserverCallback) { resize = callback } observe() {} disconnect = disconnect })
    const wrapper = form({ formItem: [0, 1, 2, 3].map(index => ({ key: `query.field${index}`, label: `字段 ${index}`, type: 'input', span: 6 })) }, {}, { inline: true })
    wrapper.vm.setFieldValue('query.field0', '不丢失')
    await wrapper.vm.onSubmit('search')
    expect(wrapper.emitted('submit')).toHaveLength(1)
    expect(wrapper.emitted('search')).toHaveLength(1)
    resize?.([{ contentRect: { width: 500 } } as ResizeObserverEntry], {} as ResizeObserver)
    await flushPromises()
    expect(wrapper.findComponent(ElForm).props('labelPosition')).toBe('top')
    expect(wrapper.vm.getFieldValue('query.field0')).toBe('不丢失')
    wrapper.unmount(); wrappers.pop()
    expect(disconnect).toHaveBeenCalled()
  })
  it('仅在内存复制，嵌套密码和禁用字段不会通过父对象泄露或被粘贴覆盖', async () => {
    const wrapper = form({ formItem: [
      { key: 'user', isSlot: true }, { key: 'user.name' },
      { key: 'user.password', props: { type: 'password' } },
      { key: 'user.token', copyable: false }, { key: 'other', props: { showPassword: true } },
    ] }, { user: { name: 'Alice', password: 'private', token: 'token' }, other: 'sensitive' })
    expect(await wrapper.vm.copyData()).toBe(true)
    expect(localStorage.length).toBe(0)
    expect(readClipboard()?.formData).toEqual({ user: { name: 'Alice' } })
    expect(wrapper.emitted('copy')?.[0][0]).toEqual({ user: { name: 'Alice' } })
    wrapper.vm.setFieldValue('user.password', 'new')
    vi.spyOn(ElMessageBox, 'confirm').mockResolvedValue('confirm' as Awaited<ReturnType<typeof ElMessageBox.confirm>>)
    expect(await wrapper.vm.pasteData()).toBe(true)
    expect(wrapper.vm.getFieldValue('user.password')).toBe('new')
    wrapper.vm.clearClipboard()
    expect(readClipboard()).toBeUndefined()
  })
  it('密码类型使用密码框，详情脱敏，持久化与系统剪贴板同样过滤', async () => {
    const writeText = vi.fn()
    vi.spyOn(navigator.clipboard, 'writeText').mockImplementation(writeText)
    const wrapper = form({ formItem: [{ key: 'pwd', type: 'password' }, { key: 'email' }] },
      { email: 'sample', pwd: 'sensitive' }, { copyToSystemClipboard: true, clipboardStorage: 'local' })
    expect(wrapper.find('input[type="password"]').exists()).toBe(true)
    await wrapper.vm.copyData()
    expect(readClipboard('local')?.formData).toEqual({ email: 'sample' })
    expect(writeText).toHaveBeenCalledWith('{"email":"sample"}')
    await wrapper.setProps({ status: 'details' })
    expect(wrapper.text()).not.toContain('sensitive')
  })
  it('同一字段切换为普通输入框时仍遵守密码和禁止复制配置', async () => {
    const wrapper = form({ formItem: [
      { key: 'items', isSlot: true },
      { key: 'items[0].pwd', type: 'password', isHidden: true },
      { key: 'items.0.pwd', type: 'input' },
      { key: 'token', copyable: false, isHidden: true }, { key: 'token' },
      { key: 'code', props: { autocomplete: 'section-account CURRENT-PASSWORD' } },
      { key: 'name' },
    ] }, { items: [{ pwd: 'private', label: '保留' }], token: 'secret', code: 'secret', name: 'Alice' })
    await wrapper.vm.copyData()
    expect(readClipboard()?.formData).toEqual({ items: [{ label: '保留' }], name: 'Alice' })
  })
  it('粘贴确认期间被清除的副本不能继续覆盖表单', async () => {
    const wrapper = form({ formItem: [{ key: 'name' }] }, { name: '旧值' })
    await wrapper.vm.copyData()
    wrapper.vm.setFieldValue('name', '新值')
    vi.spyOn(ElMessageBox, 'confirm').mockImplementation(async () => {
      wrapper.vm.clearClipboard()
      return 'confirm' as Awaited<ReturnType<typeof ElMessageBox.confirm>>
    })
    expect(await wrapper.vm.pasteData()).toBe(false)
    expect(wrapper.vm.getFieldValue('name')).toBe('新值')
    expect(wrapper.emitted('paste')).toBeUndefined()
  })
  it('显式本地缓存定时过期，旧版本副本被清除', async () => {
    vi.useFakeTimers()
    localStorage.setItem('dzs-ui:form-clipboard:v1', 'old')
    const wrapper = form({ formItem: [{ key: 'name' }] }, { name: 'Bob' }, { clipboardStorage: 'local', clipboardTtl: 100 })
    expect(localStorage.length).toBe(0)
    await wrapper.vm.copyData()
    expect(readClipboard('local')?.formData).toEqual({ name: 'Bob' })
    vi.advanceTimersByTime(101)
    expect(readClipboard('local')).toBeUndefined()
    expect(localStorage.length).toBe(0)
  })
  it('复制粘贴按路径处理，保留目标隐藏 ID，取消/损坏/异结构不覆盖', async () => {
    const options: DzsFormOptions = { formItem: [{ key: 'id', isHidden: true }, { key: 'profile.name', type: 'input' }] }
    const simple = simpleHash(JSON.stringify({ id: '', 'profile.name': '' }))
    const confirm = vi.spyOn(ElMessageBox, 'confirm').mockResolvedValue('confirm' as Awaited<ReturnType<typeof ElMessageBox.confirm>>)
    saveClipboard({ simple, formData: { id: 111, profile: { name: '来源值' } } }, 'local')
    const wrapper = form(options, { id: 222, profile: { name: '目标值' }, metadata: '保留' }, { clipboardStorage: 'local' })
    await expect(wrapper.vm.pasteData()).resolves.toBe(true)
    expect(wrapper.vm.getFormData()).toEqual({ id: 222, profile: { name: '来源值' }, metadata: '保留' })
    confirm.mockRejectedValueOnce('cancel')
    await expect(wrapper.vm.pasteData()).resolves.toBe(false)
    localStorage.setItem('dzs-ui:form-clipboard:v2', '{broken')
    await expect(wrapper.vm.pasteData()).resolves.toBe(false)
    saveClipboard({ simple: 'different', formData: { profile: { name: '错误结构' } } }, 'local')
    await expect(wrapper.vm.pasteData()).resolves.toBe(false)
    expect(wrapper.vm.getFieldValue('profile.name')).toBe('来源值')
  })
})
