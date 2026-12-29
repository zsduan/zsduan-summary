import { describe, expect, it } from 'vitest'
import { createCalendarPayload, createEmailPayload, createGeoPayload, createSmsPayload, createVCardPayload, createWifiPayload, resolveQrCodeContent } from '../src/components/dzs-qr-code/payload'

describe('二维码快捷内容', () => {
  it('日历事件的时区偏移转换为 UTC，跨日换算并去掉毫秒', () => {
    const event = createCalendarPayload({ title: '会议', start: '2026-12-25T09:00:00+08:00', end: '2026-12-25T23:00:00.123-05:00' })
    expect(event).toContain('DTSTART:20261225T010000Z\r\nDTEND:20261226T040000Z')
  })
  it('直接解析组件快捷配置，保留 value 和默认内容', () => {
    expect(resolveQrCodeContent({ vcard: { name: '张三;测试', phone: '13800000000', email: 'a@example.com', organization: 'dzs-ui', url: 'https://example.com' } }))
      .toBe('BEGIN:VCARD\r\nVERSION:3.0\r\nFN:张三\\;测试\r\nTEL:13800000000\r\nEMAIL:a@example.com\r\nORG:dzs-ui\r\nURL:https://example.com\r\nEND:VCARD')
    expect(resolveQrCodeContent({ tel: '+8613800000000' })).toBe('tel:+8613800000000')
    expect(resolveQrCodeContent({ email: 'a@example.com' })).toBe('mailto:a@example.com')
    expect(resolveQrCodeContent({ email: { email: 'a@example.com', subject: 'hello & world', body: '你好\n测试' } }))
      .toBe('mailto:a@example.com?subject=hello+%26+world&body=%E4%BD%A0%E5%A5%BD%0A%E6%B5%8B%E8%AF%95')
    expect(resolveQrCodeContent({ sms: '13800000000' })).toBe('sms:13800000000')
    expect(resolveQrCodeContent({ sms: { phone: '13800000000', body: '你好' } })).toBe('sms:13800000000?body=%E4%BD%A0%E5%A5%BD')
    expect(resolveQrCodeContent({ value: 'geo:31,121' })).toBe('geo:31,121')
    expect(resolveQrCodeContent({ value: 'BEGIN:VEVENT\r\nEND:VEVENT' })).toBe('BEGIN:VEVENT\r\nEND:VEVENT')
    expect(resolveQrCodeContent({ value: '' })).toBe('')
    expect(resolveQrCodeContent()).toBe('dzs-qr-code')
  })
  it('多种配置同时出现时快捷字段优先，value 仍可作为普通内容', () => {
    expect(resolveQrCodeContent({ wifi: { name: 'Guest', encryption: 'nopass' }, vcard: { name: '张三' }, tel: '123', value: 'text' })).toBe('WIFI:T:nopass;S:Guest;;')
    expect(resolveQrCodeContent({ vcard: { name: '张三' }, tel: '123' })).toContain('FN:张三')
    expect(resolveQrCodeContent({ tel: '123', email: 'a@example.com' })).toBe('tel:123')
    expect(resolveQrCodeContent({ email: 'a@example.com', sms: '123' })).toBe('mailto:a@example.com')
    expect(resolveQrCodeContent({ sms: '123', value: 'text' })).toBe('sms:123')
  })
  it('正确转义 WiFi 字段并省略开放网络密码', () => {
    expect(createWifiPayload({ name: 'Room;5G', password: 'a:b\\c', encryption: 'WPA', hidden: true }))
      .toBe('WIFI:T:WPA;S:Room\\;5G;P:a\\:b\\\\c;H:true;;')
    expect(createWifiPayload({ name: 'Guest', encryption: 'nopass' })).toBe('WIFI:T:nopass;S:Guest;;')
  })
  it('生成通讯录、邮件、电话短信、地图与日历内容', () => {
    expect(createVCardPayload({ name: '张三', phone: '123' })).toContain('BEGIN:VCARD\r\nVERSION:3.0\r\nFN:张三\r\nTEL:123')
    expect(createEmailPayload('a@example.com', 'hello world')).toBe('mailto:a@example.com?subject=hello+world')
    expect(createSmsPayload('123', '你好')).toBe('sms:123?body=%E4%BD%A0%E5%A5%BD')
    expect(createGeoPayload(31, 121, '上海')).toBe('geo:31,121?q=%E4%B8%8A%E6%B5%B7')
    expect(createCalendarPayload({ title: '会议', start: '2026-12-25T10:00:00', end: '2026-12-25T11:00:00' }))
      .toContain('BEGIN:VEVENT\r\nSUMMARY:会议\r\nDTSTART:20261225T100000Z\r\nDTEND:20261225T110000Z')
  })
})
