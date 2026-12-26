import { ElNotification } from 'element-plus'

export interface SendNotificationOptions {
  title: string
  msg?: string
  type?: 'success' | 'warning' | 'info' | 'error'
  duration?: number
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  audioUrl?: string
  system?: boolean
  success?: (result: { code: number; msg: string }) => void
  fail?: (error: { code: number; msg: string }) => void
}

/** 显示 Element Plus 通知，并可选发送系统通知与提示音。 */
export async function sendNotification(options: SendNotificationOptions): Promise<boolean> {
  if (!options?.title?.trim()) throw new TypeError('title 必填')
  try {
    ElNotification({ type: options.type ?? 'info', title: options.title, message: options.msg ?? '', duration: options.duration ?? 10000, position: options.position ?? 'top-right', showClose: true, zIndex: 4000 })
  } catch (error) {
    options.fail?.({ code: -1, msg: error instanceof Error ? error.message : '页面内通知创建失败' })
    return false
  }
  if (options.audioUrl) {
    try { await new Audio(options.audioUrl).play() } catch { /* 浏览器可能拦截未由用户手势触发的音频。 */ }
  }
  if (options.system === false || typeof window === 'undefined' || !('Notification' in window)) {
    options.success?.({ code: 100, msg: 'Element Plus 页面内通知已显示' })
    return true
  }
  if (!window.isSecureContext) {
    options.fail?.({ code: -1, msg: '系统通知需要 HTTPS 或 localhost' })
    return false
  }
  try {
    const permission = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission
    if (permission !== 'granted') {
      options.fail?.({ code: -1, msg: '系统通知未获授权' })
      return false
    }
    const notification = new Notification(options.title, { body: options.msg ?? '', lang: 'zh-CN' })
    notification.onclick = () => { window.focus(); notification.close() }
    options.success?.({ code: 200, msg: '页面内和系统通知已显示' })
    return true
  } catch (error) {
    options.fail?.({ code: -1, msg: error instanceof Error ? error.message : '系统通知失败' })
    return false
  }
}

export default sendNotification
