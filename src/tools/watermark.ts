export interface WatermarkOptions {
  watermark_txt: string
  watermark_x?: number
  watermark_y?: number
  watermark_rows?: number
  watermark_cols?: number
  watermark_x_space?: number
  watermark_y_space?: number
  watermark_color?: string
  watermark_alpha?: number
  watermark_fontsize?: string
  watermark_font?: string
  watermark_width?: number
  watermark_height?: number
  watermark_angle?: number
  isHtml?: boolean
}

/** 在页面上平铺固定水印。再次调用会先清除旧水印。 */
export default function watermark(options: WatermarkOptions): void {
  if (typeof document === 'undefined') return
  clearWatermark()
  const settings = { watermark_x: 20, watermark_y: 20, watermark_rows: 8, watermark_cols: 12, watermark_x_space: 100, watermark_y_space: 100, watermark_color: '#aaa', watermark_alpha: 0.4, watermark_fontsize: '15px', watermark_font: '', watermark_width: 210, watermark_height: 80, watermark_angle: 15, isHtml: false, ...options }
  const fragment = document.createDocumentFragment()
  for (let row = 0; row < settings.watermark_rows; row += 1) for (let col = 0; col < settings.watermark_cols; col += 1) {
    const element = document.createElement('div')
    element.className = 'mask_div'
    if (settings.isHtml) element.innerHTML = settings.watermark_txt
    else element.textContent = settings.watermark_txt
    Object.assign(element.style, { position: 'fixed', left: `${settings.watermark_x + col * (settings.watermark_width + settings.watermark_x_space)}px`, top: `${settings.watermark_y + row * (settings.watermark_height + settings.watermark_y_space)}px`, zIndex: '9999', pointerEvents: 'none', opacity: String(settings.watermark_alpha), color: settings.watermark_color, fontSize: settings.watermark_fontsize, fontFamily: settings.watermark_font, textAlign: 'center', width: `${settings.watermark_width}px`, height: `${settings.watermark_height}px`, transform: `rotate(-${settings.watermark_angle}deg)` })
    fragment.appendChild(element)
  }
  document.body.appendChild(fragment)
}

export function clearWatermark(): void {
  if (typeof document === 'undefined') return
  document.querySelectorAll('.mask_div').forEach(element => element.remove())
}
