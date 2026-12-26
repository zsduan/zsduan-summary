export interface RGB { r: number; g: number; b: number }
export interface ThemeOptions { prefix?: string; target?: HTMLElement }
export interface ThemeColorOptions extends ThemeOptions {
  color: string
  generate?: boolean
  name?: string
  success?: (color: string) => void
  fail?: (error: Error) => void
}

/**
 * 解析三位或六位十六进制颜色。
 * @param hex 带或不带 # 的颜色。
 * @returns RGB 通道对象；非法颜色抛出 TypeError。
 * @example hexToRgb('#409eff') // { r: 64, g: 158, b: 255 }
 */
export function hexToRgb(hex: string): RGB {
  const raw = hex.replace(/^#/, '')
  if (!/^(?:[\da-f]{3}|[\da-f]{6})$/i.test(raw)) throw new TypeError(`无效的十六进制颜色：${hex}`)
  const full = raw.length === 3 ? [...raw].map(char => char + char).join('') : raw
  return { r: parseInt(full.slice(0, 2), 16), g: parseInt(full.slice(2, 4), 16), b: parseInt(full.slice(4, 6), 16) }
}

/**
 * RGB 转十六进制，通道四舍五入并限制在 0–255。
 * @param rgb RGB 通道对象。
 * @returns 小写六位十六进制颜色。
 * @example rgbToHex({ r: 64, g: 158, b: 255 }) // '#409eff'
 */
export function rgbToHex(rgb: RGB): string {
  return '#' + [rgb.r, rgb.g, rgb.b].map(value => {
    if (!Number.isFinite(value)) throw new TypeError('RGB 通道必须是有限数值')
    return Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, '0')
  }).join('')
}

/**
 * 按第二种颜色的占比混色，与 Element Plus 色阶算法保持一致。
 * @param first 原始十六进制颜色。
 * @param second 目标十六进制颜色。
 * @param weight 第二种颜色占比，范围 0–1。
 * @returns 混合后的十六进制颜色。
 * @example mix('#409eff', '#ffffff', 0.9) // '#ecf5ff'
 */
export function mix(first: string, second: string, weight = 0.5): string {
  if (!Number.isFinite(weight) || weight < 0 || weight > 1) throw new RangeError('混色比例必须在 0–1 之间')
  const a = hexToRgb(first)
  const b = hexToRgb(second)
  return rgbToHex({ r: a.r + (b.r - a.r) * weight, g: a.g + (b.g - a.g) * weight, b: a.b + (b.b - a.b) * weight })
}

/**
 * 生成 Element Plus 主色及浅色、深色色阶，不访问 DOM，可在 SSR 中使用。
 * @param primaryColor 三位或六位十六进制主色。
 * @returns 以 --el- 开头的 CSS 变量映射。
 * @example const variables = generateTheme('#409eff')
 */
export function generateTheme(primaryColor: string): Record<string, string> {
  const primary = rgbToHex(hexToRgb(primaryColor))
  const theme: Record<string, string> = { '--el-color-primary': primary }
  for (const level of [3, 5, 7, 8, 9]) theme[`--el-color-primary-light-${level}`] = mix(primary, '#ffffff', level / 10)
  theme['--el-color-primary-dark-2'] = mix(primary, '#000000', 0.2)
  return theme
}

/**
 * 将完整主题色阶写入目标元素。无 document 的 SSR 环境安全跳过 DOM 写入。
 * @param primaryColor 十六进制主色。
 * @param options 可指定目标元素和变量前缀，默认 document.documentElement / --el-。
 * @returns 无返回值。
 * @example setTheme('#7254f3')
 */
export function setTheme(primaryColor: string, options: ThemeOptions = {}): void {
  const variables = generateTheme(primaryColor)
  const target = options.target ?? (typeof document === 'undefined' ? undefined : document.documentElement)
  if (!target) return
  for (const [key, value] of Object.entries(variables)) target.style.setProperty(key.replace('--el-', options.prefix ?? '--el-'), value)
}

/** 兼容旧版 setThemecolor 配置，同时写入自定义变量和 Element Plus 色阶。 */
export function setThemeColor(input: string | ThemeColorOptions): string {
  const options: ThemeColorOptions = typeof input === 'string' ? { color: input } : input
  try {
    const color = rgbToHex(hexToRgb(options.color))
    const target = options.target ?? (typeof document === 'undefined' ? undefined : document.documentElement)
    if (target) {
      target.style.setProperty(options.name ?? '--themecolor', color)
      if (options.generate !== false) for (let index = 0; index <= 9; index += 1) target.style.setProperty(`${options.name ?? '--themecolor'}0${index}`, `rgba(${hexToRgb(color).r},${hexToRgb(color).g},${hexToRgb(color).b},0.${index})`)
    }
    setTheme(color, options)
    options.success?.(color)
    return color
  } catch (error) {
    const reason = error instanceof Error ? error : new Error(String(error))
    options.fail?.(reason)
    throw reason
  }
}
