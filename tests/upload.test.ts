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
    await wrapper.vm.submit()
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(1)
    expect(request.mock.calls[0][0].action).toBe('/api/upload')
    expect(wrapper.vm.getFiles()[0].url).toBe('https://example.test/uploaded.png')
    expect(wrapper.vm.getFiles()).toHaveLength(1)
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
