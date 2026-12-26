export type CopyType = 'text' | 'html' | 'image'
export interface CopyOptions {
  text: string
  type?: CopyType
  success?: (result: { code: 200; msg: string }) => void
  fail?: (error: { code: 500; msg: string }) => void
}

/** 复制文本、HTML 或图片 URL。浏览器安全上下文要求 clipboard API 时会使用系统剪贴板。 */
export default async function copy(input: string | CopyOptions): Promise<boolean> {
  const options: CopyOptions = typeof input === 'string' ? { text: input } : input
  const { text, type = 'text' } = options
  const fail = (error: unknown) => {
    const result = { code: 500 as const, msg: error instanceof Error ? error.message : '复制失败' }
    options.fail?.(result)
    return false
  }
  try {
    if (!text) throw new Error('请传入复制内容')
    if (type === 'text') {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text)
      else {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.append(area)
        area.select()
        const copied = document.execCommand('copy')
        area.remove()
        if (!copied) throw new Error('当前浏览器无法访问剪贴板')
      }
    } else {
      if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') throw new Error('当前浏览器不支持复制 HTML 或图片')
      let blob: Blob
      if (type === 'html') blob = new Blob([text], { type: 'text/html' })
      else {
        const response = await fetch(text)
        if (!response.ok) throw new Error(`图片读取失败（${response.status}）`)
        const source = await response.blob()
        if (!source.type.startsWith('image/')) throw new Error('地址没有返回图片')
        const bitmap = await createImageBitmap(source)
        const canvas = document.createElement('canvas')
        canvas.width = bitmap.width
        canvas.height = bitmap.height
        const context = canvas.getContext('2d')
        if (!context) throw new Error('无法创建图片画布')
        context.drawImage(bitmap, 0, 0)
        bitmap.close()
        blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(result => result ? resolve(result) : reject(new Error('图片转换 PNG 失败')), 'image/png'))
      }
      await navigator.clipboard.write([new ClipboardItem({ [type === 'html' ? 'text/html' : 'image/png']: blob })])
    }
    options.success?.({ code: 200, msg: '复制成功' })
    return true
  } catch (error) { return fail(error) }
}
