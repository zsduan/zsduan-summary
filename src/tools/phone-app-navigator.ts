export type PhoneApp = 'wechat' | 'alipay' | 'taobao' | 'jd' | 'qq' | 'weibo' | 'other'

/** 从 UA 判断常见移动 App WebView；可传入 UA 方便测试。 */
export default function phoneAppNavigator(userAgent = typeof navigator === 'undefined' ? '' : navigator.userAgent): PhoneApp {
  if (/MicroMessenger/i.test(userAgent)) return 'wechat'
  if (/Alipay/i.test(userAgent)) return 'alipay'
  if (/(?:Taobao|TB)\/\d+\.\d+/i.test(userAgent)) return 'taobao'
  if (/JDApp/i.test(userAgent)) return 'jd'
  if (/QQ\//i.test(userAgent)) return 'qq'
  if (/WeiBo/i.test(userAgent)) return 'weibo'
  return 'other'
}
