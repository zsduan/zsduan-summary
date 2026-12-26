import { describe, expect, it } from 'vitest'
import { createCalendarPayload, createEmailPayload, createGeoPayload, createSmsPayload, createVCardPayload, createWifiPayload } from '../src/components/dzs-qr-code/payload'

describe('二维码快捷内容', () => {
  it('正确转义 WiFi 字段并省略开放网络密码', () => {
    expect(createWifiPayload({ name: 'Room;5G', password: 'a:b\\c', encryption: 'WPA', hidden: true }))
      .toBe('WIFI:T:WPA;S:Room\\;5G;P:a\\:b\\\\c;H:true;;')
    expect(createWifiPayload({ ssid: 'Guest', encryption: 'nopass' })).toBe('WIFI:T:nopass;S:Guest;;')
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
