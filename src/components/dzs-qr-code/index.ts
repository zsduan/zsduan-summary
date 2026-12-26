import Component from './dzs-qr-code.vue'
import { withInstall } from '../../install'
export const DzsQrCode = withInstall(Component, 'DzsQrCode')
export default DzsQrCode
export type { DzsQrCodeProps, DzsQrCodeOptions, DzsQrCodeWifiOptions, DzsQrCodeVCardOptions, DzsQrCodeEmailOptions, DzsQrCodeSmsOptions, DzsQrCodeCorrection, DzsQrCodeExpose } from './types'
export { createWifiPayload, createVCardPayload, createEmailPayload, createSmsPayload, createGeoPayload, createCalendarPayload } from './payload'
