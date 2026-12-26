import { afterEach, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import QrCodeDemo from '../docs/demos/qr-code-demo.vue'
import { DzsForm } from '../src/components/dzs-form'
import { DzsQrCode } from '../src/components/dzs-qr-code'
import LiveCode from '../docs/demos/live-code.vue'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => { wrapper?.unmount(); document.body.innerHTML = '' })

it('实时示例代码保留语法高亮，更新配置后高亮和复制内容一起更新', async () => {
  const code = '<script setup>\nconst option = { size: 220, value: "hello" }\n</script>\n<template><dzs-qr-code :option="option" /></template>'
  wrapper = mount(LiveCode, { props: { source: code } })
  expect(wrapper.find('.hljs-keyword').text()).toBe('const')
  expect(wrapper.find('.hljs-string').exists()).toBe(true)
  expect(wrapper.find('.hljs-number').text()).toBe('220')
  expect(wrapper.find('pre code').text()).toBe(code)
  expect(wrapper.find('button.copy').exists()).toBe(true)
  const next = code.replace('220', '300').replace('hello', '<img src=x onerror=alert(1)>')
  await wrapper.setProps({ source: next })
  expect(wrapper.find('.hljs-number').text()).toBe('300')
  expect(wrapper.find('pre code').text()).toBe(next)
  expect(wrapper.find('pre img').exists()).toBe(false)
})

it('二维码示例使用 dzs-form，字段修改和切换模式实时更新二维码配置', async () => {
  wrapper = mount(QrCodeDemo, { global: { stubs: { DzsQrCode: true } } })
  await flushPromises()
  const form = wrapper.findComponent(DzsForm)
  expect(form.exists()).toBe(true)
  expect(wrapper.find('.el-form').exists()).toBe(true)
  const settings = form.props('options')!.formItem!.filter(item => ['size', 'margin', 'fgColor', 'bgColor'].includes(item.key!))
  expect(settings).toHaveLength(4)
  settings.forEach(item => { expect(item.span).toBe(12); expect(item.colProps?.xs).toBe(12) })
  await wrapper.find('textarea').setValue('https://example.com/updated')
  await flushPromises()
  expect(wrapper.findComponent(DzsQrCode).props('option')?.value).toBe('https://example.com/updated')
  expect(wrapper.emitted('update:source')?.at(-1)?.[0]).toContain('https://example.com/updated')
  const wifiButton = wrapper.findAll('.qr-demo__shortcuts button').find(button => button.text() === '连接 WiFi')!
  await wifiButton.trigger('click')
  await flushPromises()
  expect(form.text()).toContain('WiFi 名称')
  expect(wrapper.find('.el-select').exists()).toBe(true)
  const ssid = wrapper.findAll('.el-form-item').find(item => item.text().includes('WiFi 名称'))!
  await ssid.find('input').setValue('Test WiFi')
  await flushPromises()
  expect(wrapper.findComponent(DzsQrCode).props('option')?.wifi?.name).toBe('Test WiFi')
  expect(wrapper.find('.qr-demo__preview pre').text()).toContain('S:Test WiFi;')
  expect(wrapper.emitted('update:source')?.at(-1)?.[0]).toContain('"wifi"')
  expect(wrapper.emitted('update:source')?.at(-1)?.[0]).toContain('Test WiFi')
  const size = wrapper.findAll('.el-form-item').find(item => item.find('.el-form-item__label').text() === '尺寸')!
  await size.find('input').setValue('300')
  await flushPromises()
  expect(wrapper.emitted('update:source')?.at(-1)?.[0]).toContain('"size": 300')
})

it('名片、电话、邮件和短信直接传快捷配置，切回地图时只保留 value', async () => {
  wrapper = mount(QrCodeDemo, { global: { stubs: { DzsQrCode: true } } })
  const select = async (label: string) => {
    await wrapper!.findAll('.qr-demo__shortcuts button').find(button => button.text() === label)!.trigger('click')
    await flushPromises()
    return wrapper!.findComponent(DzsQrCode).props('option')!
  }
  expect((await select('名片')).vcard).toEqual({ name: '张三', phone: '13800000000', email: 'user@example.com', organization: 'dzs-ui' })
  const name = wrapper.findAll('.el-form-item').find(item => item.find('.el-form-item__label').text() === '姓名')!
  await name.find('input').setValue('李四')
  await flushPromises()
  expect(wrapper.findComponent(DzsQrCode).props('option')?.vcard?.name).toBe('李四')
  expect(wrapper.find('.qr-demo__preview pre').text()).toContain('FN:李四')
  expect(wrapper.emitted('update:source')?.at(-1)?.[0]).toContain('"vcard"')
  expect((await select('打电话')).tel).toBe('13800000000')
  expect((await select('发邮件')).email).toEqual({ email: 'user@example.com', subject: '你好', body: '你好' })
  expect((await select('发短信')).sms).toEqual({ phone: '13800000000', body: '你好' })
  const geo = await select('地图定位')
  expect(geo.value).toContain('geo:')
  expect(geo.vcard).toBeUndefined()
  expect(geo.tel).toBeUndefined()
  expect(geo.email).toBeUndefined()
  expect(geo.sms).toBeUndefined()
  expect((await select('日历事件')).value).toContain('BEGIN:VEVENT')
})
