export type DzsQrCodeCorrection = 'L' | 'M' | 'Q' | 'H'
export interface DzsQrCodeWifiOptions {
  name?: string
  ssid?: string
  password?: string
  encryption?: 'WPA' | 'WEP' | 'nopass' | string
  type?: 'WPA' | 'WEP' | 'nopass' | string
  hidden?: boolean
}
export interface DzsQrCodeOptions {
  value?: string
  size?: number
  level?: DzsQrCodeCorrection
  errorCorrectionLevel?: DzsQrCodeCorrection
  bgColor?: string
  fgColor?: string
  margin?: number
  scale?: number
  version?: number
  wifi?: DzsQrCodeWifiOptions
  logo?: string
  logoWidth?: number
  logoHeight?: number
  text?: string
  font?: string
  fontColor?: string
  textHeight?: number
  lineWidth?: number
  lineColor?: string
  showBoder?: boolean
  showBorder?: boolean
}
export interface DzsQrCodeProps { option?: DzsQrCodeOptions }
export interface DzsQrCodeExpose { drawQrCode(): Promise<string>; getContent(): string; download(filename?: string): void }
