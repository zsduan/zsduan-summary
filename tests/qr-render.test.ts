import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import QRCode from 'qrcode'
import { DzsQrCode } from '../src/components/dzs-qr-code'

vi.mock('qrcode', () => ({ default: { toCanvas: vi.fn() } }))
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it('重绘和出错时禁用下载，恢复后只能下载新图，迟到的 Logo 不覆盖新图', async () => {
  const logos: Array<{ onload: () => void }> = []
  vi.stubGlobal('Image', class {
    onload = () => {}
    constructor() { logos.push(this) }
  })
  const context = { setTransform: vi.fn(), fillRect: vi.fn(), drawImage: vi.fn(), strokeRect: vi.fn() }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as unknown as CanvasRenderingContext2D)
  const data = vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL')
    .mockReturnValueOnce('data:image/png;base64,AAAA')
    .mockReturnValueOnce('data:image/png;base64,BBBB')
    .mockReturnValueOnce('data:image/png;base64,CCCC')
  const downloads: string[] = []
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
    downloads.push(this.href)
  })
  const wrapper = mount(DzsQrCode, { props: { option: { value: 'A' } } })
  const canDownload = () => wrapper.find('.dzs-qr-code__download').exists()
  await flushPromises()
  expect(canDownload()).toBe(true)
  wrapper.vm.download()
  await wrapper.setProps({ option: { value: 'B', logo: 'slow.png' } })
  await flushPromises()
  expect(wrapper.vm.getContent()).toBe('B')
  expect(canDownload()).toBe(false)
  wrapper.vm.download()
  expect(downloads).toEqual(['data:image/png;base64,AAAA'])
  logos[0].onload()
  await flushPromises()
  expect(canDownload()).toBe(true)
  wrapper.vm.download()
  expect(downloads.at(-1)).toBe('data:image/png;base64,BBBB')
  vi.mocked(QRCode.toCanvas).mockRejectedValueOnce(new Error('capacity'))
  await wrapper.setProps({ option: { value: 'too long' } })
  await flushPromises()
  expect(wrapper.emitted('error')).toHaveLength(1)
  expect(canDownload()).toBe(false)
  wrapper.vm.download()
  expect(downloads).toHaveLength(2)
  await wrapper.setProps({ option: { value: 'superseded', logo: 'slow.png' } })
  await flushPromises()
  await wrapper.setProps({ option: { value: 'C' } })
  await flushPromises()
  logos[1].onload()
  await flushPromises()
  wrapper.vm.download()
  expect(downloads.at(-1)).toBe('data:image/png;base64,CCCC')
  expect(data).toHaveBeenCalledTimes(3)
  expect(wrapper.emitted('ready')).toEqual([['A'], ['B'], ['C']])
  wrapper.unmount()
})
