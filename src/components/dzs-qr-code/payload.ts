import type { DzsQrCodeOptions, DzsQrCodeVCardOptions, DzsQrCodeWifiOptions } from './types'

function escapeWifi(value: string): string { return value.replace(/([\\;,:"\\])/g, '\\$1') }
export function createWifiPayload(options: DzsQrCodeWifiOptions): string {
  const encryption = options.encryption ?? 'WPA'
  const fields = [`T:${encryption}`, `S:${escapeWifi(options.name ?? '')}`]
  if (encryption !== 'nopass') fields.push(`P:${escapeWifi(options.password ?? '')}`)
  if (options.hidden !== undefined) fields.push(`H:${options.hidden ? 'true' : 'false'}`)
  return `WIFI:${fields.join(';')};;`
}
function escapeVCard(value: string | undefined): string { return (value ?? '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;') }
export function createVCardPayload(options: DzsQrCodeVCardOptions): string {
  const rows = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeVCard(options.name)}`]
  if (options.phone) rows.push(`TEL:${escapeVCard(options.phone)}`)
  if (options.email) rows.push(`EMAIL:${escapeVCard(options.email)}`)
  if (options.organization) rows.push(`ORG:${escapeVCard(options.organization)}`)
  if (options.url) rows.push(`URL:${escapeVCard(options.url)}`)
  rows.push('END:VCARD')
  return rows.join('\r\n')
}
export function createEmailPayload(email: string, subject = '', body = ''): string {
  const query = new URLSearchParams()
  if (subject) query.set('subject', subject)
  if (body) query.set('body', body)
  const suffix = query.toString()
  return `mailto:${email}${suffix ? `?${suffix}` : ''}`
}
export function createSmsPayload(phone: string, body = ''): string { return `sms:${phone}${body ? `?body=${encodeURIComponent(body)}` : ''}` }
/** 结构化快捷配置优先于普通 value，每次只编码一种内容。 */
export function resolveQrCodeContent(options: DzsQrCodeOptions = {}): string {
  if (options.wifi) return createWifiPayload(options.wifi)
  if (options.vcard) return createVCardPayload(options.vcard)
  if (options.tel !== undefined) return `tel:${options.tel}`
  if (options.email !== undefined) {
    const email = options.email
    return typeof email === 'string' ? createEmailPayload(email) : createEmailPayload(email.email, email.subject, email.body)
  }
  if (options.sms !== undefined) {
    const sms = options.sms
    return typeof sms === 'string' ? createSmsPayload(sms) : createSmsPayload(sms.phone, sms.body)
  }
  return String(options.value ?? 'dzs-qr-code')
}
export function createGeoPayload(latitude: number | string, longitude: number | string, query = '') { return `geo:${latitude},${longitude}${query ? `?q=${encodeURIComponent(query)}` : ''}` }
export function createCalendarPayload(options: { title: string; start: string; end: string; location?: string; description?: string }): string {
  const stamp = (value: string) => {
    // 保留无时区输入原有的 UTC 语义，显式偏移必须先换算为 UTC。
    const utc = /[+-]\d{2}:?\d{2}$/.test(value) ? new Date(value).toISOString() : value
    return utc.replace(/[-:]/g, '').replace(/\.\d+/, '').replace(/Z?$/i, 'Z')
  }
  return ['BEGIN:VEVENT', `SUMMARY:${escapeVCard(options.title)}`, `DTSTART:${stamp(options.start)}`, `DTEND:${stamp(options.end)}`, ...(options.location ? [`LOCATION:${escapeVCard(options.location)}`] : []), ...(options.description ? [`DESCRIPTION:${escapeVCard(options.description)}`] : []), 'END:VEVENT'].join('\r\n')
}
