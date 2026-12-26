export type DzsQrCodeCorrection = 'L' | 'M' | 'Q' | 'H'
export interface DzsQrCodeWifiOptions {
  name?: string
  password?: string
  encryption?: 'WPA' | 'WEP' | 'nopass' | string
  hidden?: boolean
}
export interface DzsQrCodeVCardOptions {
  name: string
  phone?: string
  email?: string
  organization?: string
  url?: string
}
export interface DzsQrCodeEmailOptions {
  email: string
  subject?: string
  body?: string
}
export interface DzsQrCodeSmsOptions {
  phone: string
  body?: string
}
export interface DzsQrCodeOptions {
  value?: string
  size?: number
  errorCorrectionLevel?: DzsQrCodeCorrection
  bgColor?: string
  fgColor?: string
  margin?: number
  scale?: number
  version?: number
  wifi?: DzsQrCodeWifiOptions
  vcard?: DzsQrCodeVCardOptions
  tel?: string
  email?: string | DzsQrCodeEmailOptions
  sms?: string | DzsQrCodeSmsOptions
  logo?: string
  logoWidth?: number
  logoHeight?: number
  text?: string
  font?: string
  fontColor?: string
  textHeight?: number
  lineWidth?: number
  lineColor?: string
  showBorder?: boolean
}
export interface DzsQrCodeProps { option?: DzsQrCodeOptions }
export interface DzsQrCodeExpose { drawQrCode(): Promise<string>; getContent(): string; download(filename?: string): void }
