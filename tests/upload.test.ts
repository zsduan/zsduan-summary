import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, ref } from 'vue'
import { ElUpload } from 'element-plus'
import type { UploadRawFile } from 'element-plus'
import { DzsUploadImg } from '../src/components/dzs-upload-img'
import { DzsUploadFile } from '../src/components/dzs-upload-file'

const wrappers: Array<{ unmount(): void }> = []
beforeEach(() => {
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:local-preview')
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
})
afterEach(() => { wrappers.splice(0).forEach(wrapper => wrapper.unmount()); document.body.innerHTML = '' })
function file(name: string, type: string, uid = 101) {
  return Object.assign(new File(['content'], name, { type }), { uid }) as UploadRawFile
}

describe('沿用 el-upload 的上传组件', () => {
  it('无后缀的文件名不能命中扩展名，保留大小写不敏感的后缀和独立 MIME 匹配', async () => {
    const wrapper = mount(DzsUploadFile, { props: { fileType: ['txt', 'image/png'], limit: 5, multiple: true, autoUpload: false } })
    wrappers.push(wrapper)
    const input = wrapper.get('input[type="file"]')
    const files = ['txt', 'notes.TXT', 'no-suffix', 'empty.'].map((name, i) => file(name, 'application/octet-stream', i + 1))
    files.push(file('photo', 'image/png', 5))
    Object.defineProperty(input.element, 'files', { value: files })
    await input.trigger('change')
    await flushPromises()
    const accepted = ['notes.TXT', 'photo']
    expect(wrapper.vm.getFiles().map(item => item.name)).toEqual(accepted)
    expect(wrapper.emitted<[{ name: string }]>('select')?.map(([item]) => item.name)).toEqual(accepted)
    for (const event of ['change', 'update:modelValue']) {
      const events = wrapper.emitted<[{ name: string }[]]>(event)!
      expect(events.at(-1)?.[0].map(item => item.name)).toEqual(accepted)
      expect(events.every(([list]) => list.every(item => accepted.includes(item.name)))).toBe(true)
    }
  })
  it('多选时每次通知都排除不合规文件，合法文件索引连续', async () => {
    const wrapper = mount(DzsUploadFile, { props: { fileType: ['txt'], limit: 4, autoUpload: false } })
    wrappers.push(wrapper)
    const input = wrapper.get('input[type="file"]')
    const files = ['A.txt', 'B.csv', 'C.txt', 'D.csv'].map((name, i) => file(name, 'text/plain', i + 1))
    Object.defineProperty(input.element, 'files', { value: files })
    await input.trigger('change')
    await flushPromises()
    expect(wrapper.vm.getFiles().map(item => item.name)).toEqual(['A.txt', 'C.txt'])
    expect(wrapper.emitted('error')).toHaveLength(2)
    expect(wrapper.emitted<[{ fileIndex: number }]>('select')?.map(([item]) => item.fileIndex)).toEqual([0, 1])
    for (const event of ['update:modelValue', 'change', 'upload-remove']) {
      const events = wrapper.emitted<[{ name: string }[]]>(event)!
      expect(events.length).toBeGreaterThan(0)
      for (const [list] of events) expect(list.every(item => item.name.endsWith('.txt'))).toBe(true)
    }
  })
  it('图片本地选取、双模型、移除与预览关闭', async () => {
    const wrapper = mount(DzsUploadImg, { props: { autoUpload: false, limit: 3 } })
    wrappers.push(wrapper)
    const upload = wrapper.findComponent(ElUpload)
    expect(upload.exists()).toBe(true)
    upload.vm.handleStart(file('photo.png', 'image/png'))
    await flushPromises()
    const images = wrapper.vm.getFiles()
    expect(images).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual(images)
    wrapper.vm.preview(images[0])
    await flushPromises()
    expect(document.body.querySelector('.dzs-upload-img__preview')).toBeTruthy()
    ;(document.body.querySelector('.el-dialog__headerbtn') as HTMLElement).click()
    await flushPromises()
    expect(wrapper.findComponent({ name: 'ElDialog' }).vm.visible).toBe(false)
    wrapper.vm.remove(images[0])
    await flushPromises()
    expect(wrapper.vm.getFiles()).toHaveLength(0)
  })
  it('自定义回调只执行一次，响应回填不会重复插入', async () => {
    const handler = vi.fn((file, success) => { success({ path: 'https://example.test/', url: 'image.png' }, file) })
    const wrapper = mount(DzsUploadImg, { props: { uploadFun: handler } })
    wrappers.push(wrapper)
    const upload = wrapper.findComponent(ElUpload)
    expect(upload.props('autoUpload')).toBe(false)
    upload.vm.handleStart(file('photo.png', 'image/png'))
    await flushPromises()
    expect(handler).toHaveBeenCalledTimes(1)
    expect(wrapper.vm.getFiles()).toHaveLength(1)
    expect(wrapper.vm.getFiles()[0].url).toBe('https://example.test/image.png')
    expect(wrapper.vm.getFiles()[0].status).toBe('success')
  })
  it('默认请求仍由 el-upload 发出，成功后回填服务端 URL', async () => {
    const request = vi.fn(options => { options.onSuccess({ url: 'https://example.test/uploaded.png' }) })
    const wrapper = mount(DzsUploadImg, { props: { autoUpload: false, action: '/api/upload' }, attrs: { httpRequest: request } })
    wrappers.push(wrapper)
    wrapper.findComponent(ElUpload).vm.handleStart(file('photo.png', 'image/png'))
    await flushPromises()
    expect(wrapper.emitted('select')).toHaveLength(1)
    expect(wrapper.emitted('upload-success')).toBeUndefined()
    await wrapper.vm.submit()
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(1)
    expect(wrapper.emitted('upload-success')).toHaveLength(1)
    expect(request.mock.calls[0][0].action).toBe('/api/upload')
    expect(wrapper.vm.getFiles()[0].url).toBe('https://example.test/uploaded.png')
    expect(wrapper.vm.getFiles()).toHaveLength(1)
  })
  it('手动自定义上传只在提交后成功，多选默认跟随 limit 并允许显式关闭', async () => {
    const uploadFun = vi.fn(async () => ({ url: '/uploaded.txt' }))
    const wrapper = mount(DzsUploadFile, { props: { limit: 3, autoUpload: false, uploadFun } })
    wrappers.push(wrapper)
    const upload = wrapper.getComponent(ElUpload)
    expect(upload.props('multiple')).toBe(true)
    upload.vm.handleStart(file('a.txt', 'text/plain'))
    await flushPromises()
    expect(uploadFun).not.toHaveBeenCalled()
    expect(wrapper.emitted('select')).toHaveLength(1)
    await wrapper.vm.submit()
    await flushPromises()
    expect(wrapper.emitted('upload-success')).toHaveLength(1)
    await wrapper.setProps({ multiple: false })
    expect(upload.props('multiple')).toBe(false)
  })
  it('实际多选按文件返回各自的索引，移除后忽略迟到的成功回调', async () => {
    const callbacks: Array<(value: string) => void> = []
    const wrapper = mount(DzsUploadFile, { props: {
      limit: 3, autoUpload: false, uploadFun: (_, success) => { callbacks.push(success) },
    } })
    wrappers.push(wrapper)
    const input = wrapper.get('input[type="file"]')
    Object.defineProperty(input.element, 'files', { value: [file('a.txt', 'text/plain'), file('b.txt', 'text/plain')] })
    await input.trigger('change')
    await flushPromises()
    expect(wrapper.emitted<[{ fileIndex: number }]>('select')?.map(([f]) => f.fileIndex)).toEqual([0, 1])
    expect(callbacks).toHaveLength(0)
    await wrapper.vm.submit()
    await wrapper.vm.submit()
    expect(callbacks).toHaveLength(2)
    wrapper.vm.remove(wrapper.vm.getFiles()[0])
    await flushPromises()
    callbacks[0]('/a.txt')
    callbacks[1]('/b.txt')
    callbacks[1]('/b2.txt')
    expect(wrapper.emitted('upload-success')).toHaveLength(1)
    expect(wrapper.vm.getFiles().map(item => item.url)).toEqual(['/b.txt'])
  })
  it('自动上传只对无效文件报告一次错误，不发请求，也不触发选择与成功', async () => {
    const request = vi.fn()
    const wrapper = mount(DzsUploadFile, { props: { fileType: ['txt'] }, attrs: { httpRequest: request } })
    wrappers.push(wrapper)
    const input = wrapper.get('input[type="file"]')
    Object.defineProperty(input.element, 'files', { value: [file('a.png', 'image/png')] })
    await input.trigger('change')
    await flushPromises()
    expect(wrapper.emitted('error')).toHaveLength(1)
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(wrapper.emitted('upload-success')).toBeUndefined()
    expect(request).not.toHaveBeenCalled()
    expect(wrapper.vm.getFiles()).toHaveLength(0)
  })
  it('文件保留拖拽/按钮模式及字节校验，详情隐藏上传入口', async () => {
    const wrapper = mount(DzsUploadFile, { props: { autoUpload: false, fileType: ['txt'], maxSize: 2 } })
    wrappers.push(wrapper)
    const upload = wrapper.findComponent(ElUpload)
    expect(upload.props('drag')).toBe(true)
    upload.vm.handleStart(file('archive.v1.TXT', 'text/plain'))
    await flushPromises()
    expect(wrapper.vm.getFiles()).toHaveLength(0)
    expect(wrapper.emitted('error')?.[0]?.[0]).toBeInstanceOf(Error)
    await wrapper.setProps({ maxSize: 1024, isButton: true })
    upload.vm.handleStart(file('archive.v1.TXT', 'text/plain', 102))
    await flushPromises()
    expect(wrapper.vm.getFiles()).toHaveLength(1)
    expect(upload.props('drag')).toBe(false)
    await wrapper.setProps({ status: 'details' })
    expect(upload.props('disabled')).toBe(true)
    expect(wrapper.classes()).toContain('is-readonly')
  })
  it('父组件清空 value 后同步清空文件列表', async () => {
    const wrapper = mount(DzsUploadFile, { props: { modelValue: ['https://example.test/a.txt'] } })
    wrappers.push(wrapper)
    expect(wrapper.vm.getFiles()).toHaveLength(1)
    await wrapper.setProps({ modelValue: [] })
    expect(wrapper.vm.getFiles()).toHaveLength(0)
  })
  it('嵌套在 label 中时删除和预览不会把点击冒泡到文件选择器', async () => {
    const parentClicks = ref(0)
    const Parent = defineComponent({
      components: { DzsUploadImg },
      setup: () => ({ parentClicks }),
      template: '<label @click="parentClicks++"><DzsUploadImg ref="upload" :auto-upload="false" /></label>',
    })
    const wrapper = mount(Parent)
    wrappers.push(wrapper)
    const upload = wrapper.findComponent(DzsUploadImg)
    const element = upload.findComponent(ElUpload)
    element.vm.handleStart(file('photo.png', 'image/png'))
    await flushPromises()
    await upload.find('.el-upload-list__item-delete').trigger('click')
    await flushPromises()
    expect(parentClicks.value).toBe(0)
    element.vm.handleStart(file('photo.png', 'image/png', 102))
    await flushPromises()
    await upload.find('.el-upload-list__item-preview').trigger('click')
    expect(parentClicks.value).toBe(0)
  })
})
