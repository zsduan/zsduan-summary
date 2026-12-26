export interface UserAgentInfo {
  userAgent: string
  browserName: string
  browserVersion: string
  osName: string
  deviceName: string
  isMobile: boolean
}

/** 读取浏览器 UA 并识别常见浏览器、系统和移动设备。 */
export function getUserAgent(userAgent = typeof navigator === 'undefined' ? '' : navigator.userAgent): UserAgentInfo {
  const browserRules: Array<[string, RegExp]> = [
    ['Edge', /(?:Edg|EdgiOS|EdgA)\/([\d.]+)/], ['Opera', /(?:OPR|Opera)\/([\d.]+)/],
    ['Chrome', /(?:Chrome|CriOS)\/([\d.]+)/], ['Firefox', /(?:Firefox|FxiOS)\/([\d.]+)/],
    ['Safari', /Version\/([\d.]+).*Safari/], ['Internet Explorer', /(?:MSIE |rv:)([\d.]+)/],
  ]
  let browserName = 'Unknown', browserVersion = ''
  for (const [name, rule] of browserRules) {
    const match = userAgent.match(rule)
    if (match) { browserName = name; browserVersion = match[1]; break }
  }
  let osName = 'Unknown'
  if (/Windows/i.test(userAgent)) osName = 'Windows'
  else if (/Android/i.test(userAgent)) osName = 'Android'
  else if (/(iPhone|iPad|iPod)/i.test(userAgent)) osName = 'iOS'
  else if (/Mac OS X|Macintosh/i.test(userAgent)) osName = 'macOS'
  else if (/Linux/i.test(userAgent)) osName = 'Linux'
  const deviceName = /iPhone/i.test(userAgent) ? 'iPhone' : /iPad/i.test(userAgent) ? 'iPad' : /Android/i.test(userAgent) ? 'Android device' : 'Desktop'
  return { userAgent, browserName, browserVersion, osName, deviceName, isMobile: /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent) }
}

export default getUserAgent
