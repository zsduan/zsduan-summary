import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { compile } from 'sass'
import { ElDialog, ElDropdown, ElDropdownItem, ElMessageBox } from 'element-plus'
import { DzsHeaderButton } from '../src/components/dzs-header-button'
import { DzsDialog } from '../src/components/dzs-dialog'
import { DzsUploadFile } from '../src/components/dzs-upload-file'

const wrappers: Array<{ unmount(): void }> = []
afterEach(() => { wrappers.splice(0).forEach(wrapper => wrapper.unmount()); document.body.innerHTML = ''; vi.restoreAllMocks() })

describe('迁移的顶部操作栏', () => {
  it('编译后显式声明所有具体动作事件', () => {
    expect(DzsHeaderButton.emits).toEqual(expect.arrayContaining(['add', 'export', 'exportAll', 'exportCurrent', 'exportSelect', 'batchDelete']))
  })
  it('新增与通用事件各触发一次，规则为空仍保留插槽', async () => {
    const onAdd = vi.fn()
    const onBtnClick = vi.fn()
    const wrapper = mount(DzsHeaderButton, { props: { rules: ['add'], onAdd, onBtnClick }, slots: { left: '左侧内容', default: '自定义操作', right: '右侧内容' } })
    wrappers.push(wrapper)
    await wrapper.find('button').trigger('click')
    expect(onAdd).toHaveBeenCalledTimes(1)
    expect(onBtnClick).toHaveBeenCalledTimes(1)
    expect(onBtnClick).toHaveBeenCalledWith('add')
    await wrapper.setProps({ rules: [] })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.text()).toContain('自定义操作')
  })
  it('导出菜单仅显示已授权的项目', async () => {
    const wrapper = mount(DzsHeaderButton, { props: { rules: ['export-current'] }, attachTo: document.body })
    wrappers.push(wrapper)
    wrapper.findComponent(ElDropdown).vm.handleOpen()
    await flushPromises()
    const items = wrapper.findAllComponents(ElDropdownItem)
    expect(items).toHaveLength(1)
    expect(items[0].props('command')).toBe('exportCurrent')
    wrapper.findComponent(ElDropdown).vm.$emit('command', 'exportCurrent')
    expect(wrapper.emitted('exportCurrent')).toHaveLength(1)
    expect(wrapper.emitted('btnClick')).toEqual([['exportCurrent']])
  })
  it('批量删除需确认，取消不触发，禁用时不弹确认框', async () => {
    const confirm = vi.spyOn(ElMessageBox, 'confirm').mockResolvedValue('confirm' as Awaited<ReturnType<typeof ElMessageBox.confirm>>)
    const onBatchDelete = vi.fn()
    const wrapper = mount(DzsHeaderButton, { props: { rules: ['delete'], onBatchDelete } })
    wrappers.push(wrapper)
    await wrapper.vm.batchDelete()
    expect(onBatchDelete).toHaveBeenCalledTimes(1)
    expect(wrapper.emitted('btnClick')).toEqual([['batchDelete']])
    confirm.mockRejectedValueOnce('cancel')
    await wrapper.vm.batchDelete()
    expect(onBatchDelete).toHaveBeenCalledTimes(1)
    await wrapper.setProps({ isBatchDelete: true })
    await wrapper.vm.batchDelete()
    expect(confirm).toHaveBeenCalledTimes(2)
  })
  it('导入继续使用 dzs-upload-file，changeFile 兼容监听器不重复触发', () => {
    const onChangeFile = vi.fn()
    const wrapper = mount(DzsHeaderButton, {
      props: { rules: ['import'], action: '/upload/excel', uploadProps: { autoUpload: false }, onChangeFile },
      global: { stubs: { ElPopover: { template: '<div><slot /><slot name="reference" /></div>' } } },
    })
    wrappers.push(wrapper)
    const uploader = wrapper.findComponent(DzsUploadFile)
    expect(uploader.props('action')).toBe('/upload/excel')
    expect(uploader.props('fileType')).toEqual(['xls', 'xlsx'])
    const files = [{ uid: 1, name: 'data.xlsx', status: 'success' }]
    uploader.vm.$emit('change', files)
    expect(onChangeFile).toHaveBeenCalledTimes(1)
    expect(onChangeFile).toHaveBeenCalledWith(files)
  })
})

describe('迁移的 el-dialog 弹窗', () => {
  it('普通和全屏状态下标题栏贴边、标题与两个按钮垂直居中', async () => {
    const style = document.createElement('style')
    style.textContent = compile('src/styles/components/dzs-dialog.scss', { loadPaths: ['node_modules'] }).css
    document.body.appendChild(style)
    const wrapper = mount(DzsDialog, {
      props: { modelValue: true, title: '居中标题', backgroundColor: '#112233' },
    })
    wrappers.push(wrapper)
    await flushPromises()
    for (const fullscreen of [false, true]) {
      await wrapper.setProps({ fullscreen })
      const dialog = document.querySelector('.el-dialog.dzs-dialog')!
      const header = dialog.querySelector('.el-dialog__header')!
      expect(header.parentElement).toBe(dialog)
      const dialogStyle = getComputedStyle(dialog)
      expect([dialogStyle.paddingTop, dialogStyle.paddingLeft, dialogStyle.paddingRight]).toEqual(['0px', '0px', '0px'])
      expect(getComputedStyle(header).backgroundColor).toBe('#112233')
      expect(getComputedStyle(header).alignItems).toBe('center')
      expect(getComputedStyle(header.querySelector('.dzs-dialog__header')!).alignItems).toBe('center')
      const close = getComputedStyle(header.querySelector('.el-dialog__headerbtn')!)
      const expand = getComputedStyle(header.querySelector('.dzs-dialog__fullscreen')!)
      expect(close.position).toBe('static')
      expect(close.height).toBe(expand.height)
      expect(close.alignItems).toBe('center')
      expect(expand.alignItems).toBe('center')
    }
  })
  it('默认模型和生命周期，标题/底部插槽保留', async () => {
    const wrapper = mount(DzsDialog, { props: { modelValue: true, title: '旧接口', options: { closeOnClickModal: false } }, slots: { title: '<strong>自定义标题</strong>', default: '内容', footer: '<button>完成</button>' } })
    wrappers.push(wrapper)
    await flushPromises()
    const dialog = wrapper.findComponent(ElDialog)
    expect(dialog.props('modelValue')).toBe(true)
    expect(dialog.props('draggable')).toBe(true)
    expect(dialog.props('closeOnClickModal')).toBe(false)
    expect(document.body.textContent).toContain('自定义标题')
    expect(document.body.textContent).toContain('完成')
    dialog.vm.$emit('close')
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    expect(wrapper.emitted('close')).toHaveLength(1)
    await wrapper.setProps({ modelValue: false })
    expect(dialog.props('modelValue')).toBe(false)
  })
  it('全屏切换、双击标题与恢复宽度，外部 fullscreen 同步', async () => {
    const wrapper = mount(DzsDialog, { props: { modelValue: true, width: 600 } })
    wrappers.push(wrapper)
    await flushPromises()
    const dialog = wrapper.findComponent(ElDialog)
    const header = document.querySelector('.dzs-dialog__header')!
    header.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))
    await flushPromises()
    expect(dialog.props('fullscreen')).toBe(true)
    wrapper.vm.closeFullscreen()
    await flushPromises()
    expect(dialog.props('fullscreen')).toBe(false)
    expect(dialog.props('width')).toBe(600)
    await wrapper.setProps({ fullscreen: true })
    expect(dialog.props('fullscreen')).toBe(true)
    expect(wrapper.emitted('fullscreen-change')).toEqual([[true], [false]])
  })
  it('左右缩放有最小宽度，结束后清理监听，全屏时隐藏缩放控件', async () => {
    const wrapper = mount(DzsDialog, { props: { modelValue: true, minWidth: 400, width: 600 } })
    wrappers.push(wrapper)
    await flushPromises()
    const dialogElement = document.querySelector('.el-dialog.dzs-dialog')!
    vi.spyOn(dialogElement, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 600, 300))
    const right = document.querySelector('.dzs-dialog__resize.is-right')!
    right.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: 600 }))
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 650 }))
    await flushPromises()
    expect(wrapper.findComponent(ElDialog).props('width')).toBe('700px')
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 0 }))
    await flushPromises()
    expect(wrapper.findComponent(ElDialog).props('width')).toBe('400px')
    document.dispatchEvent(new PointerEvent('pointerup'))
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 700 }))
    await flushPromises()
    expect(wrapper.findComponent(ElDialog).props('width')).toBe('400px')
    wrapper.vm.openFullscreen()
    await flushPromises()
    expect(document.querySelector('.dzs-dialog__resize')).toBeNull()
  })
  it('颜色仅影响当前实例；原生属性更新继续透传', async () => {
    const first = mount(DzsDialog, { props: { modelValue: true, backgroundColor: '#112233', fontColor: '#ffffff', options: { closeOnClickModal: false } } })
    const second = mount(DzsDialog, { props: { modelValue: true, backgroundColor: '#abcdef' } })
    wrappers.push(first, second)
    await flushPromises()
    const dialogs = document.querySelectorAll<HTMLElement>('.el-dialog.dzs-dialog')
    expect(dialogs[0].style.getPropertyValue('--el-dialog-header-background')).toBe('#112233')
    expect(dialogs[1].style.getPropertyValue('--el-dialog-header-background')).toBe('#abcdef')
    await first.setProps({ options: { closeOnClickModal: true } })
    expect(first.findComponent(ElDialog).props('closeOnClickModal')).toBe(true)
  })
})
