import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import NoticeBarDemo from '../docs/demos/notice-bar-demo.vue'
import { demoAsset } from '../docs/demos/demo-assets'

afterEach(() => vi.unstubAllEnvs())

describe('文档交互回归', () => {
  it('通知栏可以通过演示按钮关闭后重新打开', async () => {
    const wrapper = mount(NoticeBarDemo)
    const noticeCount = wrapper.findAll('.dzs-notice-bar').length
    const buttons = wrapper.findAll('.demo-row button')
    await buttons[1].trigger('click')
    expect(wrapper.findAll('.dzs-notice-bar')).toHaveLength(noticeCount - 1)
    await buttons[0].trigger('click')
    expect(wrapper.findAll('.dzs-notice-bar')).toHaveLength(noticeCount)
    wrapper.unmount()
  })

  it.each(['/', '/zsduan-summary/'])('演示资源跟随 base %s', base => {
    vi.stubEnv('BASE_URL', base)
    expect(demoAsset('tool-image.svg')).toBe(`${base}demo/tool-image.svg`)
    expect(demoAsset('excel-sample.xlsx')).toBe(`${base}demo/excel-sample.xlsx`)
  })
})
