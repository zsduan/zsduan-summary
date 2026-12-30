import { createWatermarkTiles } from '../shared/watermark'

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
  document.body.appendChild(createWatermarkTiles(options))
}

export function clearWatermark(): void {
  if (typeof document === 'undefined') return
  document.querySelectorAll('.mask_div').forEach(element => element.remove())
}
