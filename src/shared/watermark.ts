import type { WatermarkOptions } from '../tools/watermark'

/** 页面水印使用固定坐标，局部水印在容器内均匀分布。 */
export function createWatermarkTiles(options: WatermarkOptions, local = false) {
  const settings = {
    watermark_x: 20,
    watermark_y: 20,
    watermark_rows: 8,
    watermark_cols: 12,
    watermark_x_space: 100,
    watermark_y_space: 100,
    watermark_color: '#aaa',
    watermark_alpha: 0.4,
    watermark_fontsize: '15px',
    watermark_font: '',
    watermark_width: 210,
    watermark_height: 80,
    watermark_angle: 15,
    isHtml: false,
    ...options,
  }
  const { watermark_rows: rows, watermark_cols: cols } = settings
  const fragment = document.createDocumentFragment()
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const element = document.createElement('div')
      if (!local) element.className = 'mask_div'
      if (!local && settings.isHtml) element.innerHTML = settings.watermark_txt
      else element.textContent = settings.watermark_txt
      Object.assign(element.style, {
        position: local ? 'absolute' : 'fixed',
        left: local
          ? `${((col + 0.5) / cols) * 100}%`
          : `${settings.watermark_x + col * (settings.watermark_width + settings.watermark_x_space)}px`,
        top: local
          ? `${((row + 0.5) / rows) * 100}%`
          : `${settings.watermark_y + row * (settings.watermark_height + settings.watermark_y_space)}px`,
        zIndex: local ? 'auto' : '9999',
        pointerEvents: 'none',
        opacity: String(settings.watermark_alpha),
        color: settings.watermark_color,
        fontSize: settings.watermark_fontsize,
        fontFamily: settings.watermark_font,
        textAlign: 'center',
        width: local ? `${100 / cols}%` : `${settings.watermark_width}px`,
        height: local ? 'auto' : `${settings.watermark_height}px`,
        transform: `${local ? 'translate(-50%, -50%) ' : ''}rotate(-${settings.watermark_angle}deg)`,
      })
      if (local) Object.assign(element.style, { overflow: 'hidden', textOverflow: 'ellipsis' })
      fragment.appendChild(element)
    }
  }
  return fragment
}
