export interface FormatHtmlImagesOptions {
  html: string
  imageBaseUrl?: string
  maxWidth?: string
  success?: (html: string) => void
  fail?: (error: Error) => void
}

/** 为 HTML 图片补充自适应样式，并可为相对图片地址添加前缀。 */
export function formatHtmlImages(options: FormatHtmlImagesOptions): string {
  if (typeof options?.html !== 'string' || !options.html) {
    const error = new TypeError('html 必须是非空字符串')
    options?.fail?.(error)
    throw error
  }
  const base = options.imageBaseUrl ?? ''
  const maxWidth = options.maxWidth ?? '100%'
  const result = options.html.replace(/<img\b[^>]*>/gi, (tag) => {
    const hasStyle = /\bstyle\s*=\s*(["'])(.*?)\1/i.exec(tag)
    let next = tag
    const style = hasStyle?.[2] ?? ''
    const declarations = style.split(';').map(part => part.trim()).filter(Boolean)
    if (!declarations.some(part => /^max-width\s*:/i.test(part))) declarations.push(`max-width:${maxWidth}`)
    if (!declarations.some(part => /^height\s*:/i.test(part))) declarations.push('height:auto')
    const merged = declarations.join('; ')
    if (hasStyle) next = next.replace(hasStyle[0], `style=${hasStyle[1]}${merged}${hasStyle[1]}`)
    else next = next.replace(/^<img\b/i, `<img style="${merged}"`)
    if (base) next = next.replace(/\bsrc\s*=\s*(["'])(.*?)\1/i, (srcAttr, quote: string, src: string) => {
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(src)) return srcAttr
      return `src=${quote}${base.replace(/\/$/, '')}/${src.replace(/^\//, '')}${quote}`
    })
    return next
  })
  options.success?.(result)
  return result
}

export default formatHtmlImages
