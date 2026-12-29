<template>
  <div class="dzs-qr-code" :style="{ width: dimensions.size + 'px', maxWidth: '100%' }">
    <canvas ref="canvasRef" class="dzs-qr-code__canvas" :style="{ width: dimensions.size + 'px', maxWidth: '100%', height: 'auto' }" role="img" :aria-label="`二维码：${content}`" />
    <button v-if="currentDataUrl" type="button" class="dzs-qr-code__download" @click="download()">下载二维码</button>
  </div>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import QRCode from 'qrcode'
import type { QRCodeToDataURLOptions } from 'qrcode'
import { resolveQrCodeContent } from './payload'
import type { DzsQrCodeExpose, DzsQrCodeOptions, DzsQrCodeProps } from './types'

defineOptions({ name: 'DzsQrCode' })
const props = withDefaults(defineProps<DzsQrCodeProps>(), { option: () => ({}) })
const emit = defineEmits<{
  (event: 'qrCode', dataUrl: string): void
  (event: 'error', error: Error): void
  (event: 'ready', content: string): void
  (event: 'logo-error', url: string): void
}>()
const defaults: Required<Omit<DzsQrCodeOptions, 'wifi' | 'vcard' | 'tel' | 'email' | 'sms' | 'logo'>> = {
  value: 'dzs-qr-code', size: 200, errorCorrectionLevel: 'M', bgColor: '#ffffff', fgColor: '#000000', margin: 0, scale: 4, version: -1,
  logoWidth: 40, logoHeight: 40, text: '', font: 'bold 16px Arial', fontColor: '#000000', textHeight: 30, lineWidth: 2, lineColor: '#000000', showBorder: true,
}
const canvasRef = ref<HTMLCanvasElement>()
const generation = ref(0)
const currentDataUrl = ref('')
let disposed = false
const options = computed(() => ({ ...defaults, ...props.option, size: Math.min(1200, Math.max(80, Math.round(Number(props.option?.size) || defaults.size))) }))
const content = computed(() => resolveQrCodeContent(props.option))
const dimensions = computed(() => ({ size: options.value.size, footer: options.value.text ? Math.max(20, Number(options.value.textHeight) || 30) : 0, border: options.value.showBorder }))
async function loadLogo(url: string): Promise<HTMLImageElement | undefined> {
  if (!url) return
  return new Promise(resolve => {
    const image = new Image()
    if (!url.startsWith('data:') && !url.startsWith('blob:')) image.crossOrigin = 'anonymous'
    image.onload = () => resolve(image)
    image.onerror = () => resolve(undefined)
    image.src = url
  })
}
async function drawQrCode(): Promise<string> {
  const id = ++generation.value
  currentDataUrl.value = ''
  const target = canvasRef.value
  if (!target || disposed) return ''
  const config = options.value
  const size = config.size
  const footer = dimensions.value.footer
  const pixelRatio = Math.min(3, Math.max(1, window.devicePixelRatio || 1))
  // 设置画布尺寸会清除旧图，异步绘制和等待 Logo 期间不展示上一条内容。
  const outputHeight = size + footer
  target.width = Math.round(size * pixelRatio); target.height = Math.round(outputHeight * pixelRatio)
  target.style.height = `${outputHeight}px`
  const value = content.value
  const qrCanvas = document.createElement('canvas')
  const qrOptions: QRCodeToDataURLOptions = {
    width: size * pixelRatio,
    margin: Math.max(0, Math.floor(Number(config.margin) || 0)),
    scale: Math.max(1, Math.floor(Number(config.scale) || 1)),
    version: Number(config.version) < 1 ? undefined : Number(config.version),
    errorCorrectionLevel: config.errorCorrectionLevel,
    color: { dark: config.fgColor, light: config.bgColor },
  }
  try {
    await QRCode.toCanvas(qrCanvas, value, qrOptions)
    if (id !== generation.value || disposed) return ''
    const logo = await loadLogo(config.logo || '')
    if (id !== generation.value || disposed || canvasRef.value !== target) return ''
    if (config.logo && !logo) emit('logo-error', config.logo)
    const context = target.getContext('2d')
    if (!context) throw new Error('当前浏览器不支持 Canvas')
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    context.fillStyle = config.bgColor; context.fillRect(0, 0, size, outputHeight)
    context.drawImage(qrCanvas, 0, 0, size, size)
    if (logo) {
      const width = Math.min(size * .3, Math.max(1, Number(config.logoWidth) || 40))
      const height = Math.min(size * .3, Math.max(1, Number(config.logoHeight) || 40))
      const left = (size - width) / 2, top = (size - height) / 2
      context.fillStyle = config.bgColor; context.fillRect(left - 3, top - 3, width + 6, height + 6)
      context.drawImage(logo, left, top, width, height)
    }
    if (config.text) {
      context.font = config.font; context.fillStyle = config.fontColor; context.textAlign = 'center'; context.textBaseline = 'middle'
      context.fillText(config.text, size / 2, size + footer / 2, size - 12)
    }
    if (dimensions.value.border) {
      context.lineWidth = Math.max(1, Number(config.lineWidth) || 2); context.strokeStyle = config.lineColor
      const inset = context.lineWidth / 2; context.strokeRect(inset, inset, size - context.lineWidth, outputHeight - context.lineWidth)
    }
    currentDataUrl.value = target.toDataURL('image/png')
    emit('qrCode', currentDataUrl.value)
    emit('ready', value)
    return currentDataUrl.value
  } catch (cause) {
    if (id === generation.value && !disposed) {
      target.width = Math.round(size * pixelRatio)
      currentDataUrl.value = ''
      emit('error', cause instanceof Error ? cause : new Error(String(cause)))
    }
    return ''
  }
}
function download(filename = 'dzs-qrcode.png') {
  if (!currentDataUrl.value || disposed) return
  const link = document.createElement('a'); link.href = currentDataUrl.value; link.download = filename; link.click()
}
watch(() => props.option, () => { if (canvasRef.value) void drawQrCode() }, { deep: true, flush: 'sync' })
onMounted(() => { void drawQrCode() })
onBeforeUnmount(() => { disposed = true; generation.value++ })
defineExpose<DzsQrCodeExpose>({ drawQrCode, getContent: () => content.value, download })
</script>
