<template>
  <button type="button" class="dzs-identifying-code-canvans dzs-code-canvans-box" :disabled="disabled" aria-label="刷新验证码" title="点击刷新验证码" :style="{ width: dimensions.width + 'px', height: dimensions.height + 'px' }" @click="generateCode">
    <canvas v-show="!unavailable" ref="canvasRef" class="dzs-code-canvans" aria-hidden="true" />
    <span v-if="unavailable" class="dzs-identifying-code-canvans__fallback">{{ code }}</span>
  </button>
</template>
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { DzsIdentifyingCodeCanvansExpose, DzsIdentifyingCodeCanvansProps } from './types'
defineOptions({ name: 'DzsIdentifyingCodeCanvans' })
const props = withDefaults(defineProps<DzsIdentifyingCodeCanvansProps>(), { modelValue: undefined, value: undefined, codeArr: () => [], uppercase: false, caseSensitive: false, length: 4, width: 120, height: 44, disabled: false })
const emit = defineEmits<{ (event: 'update:modelValue' | 'update:value' | 'change', code: string): void }>()
const canvasRef = ref<HTMLCanvasElement>()
const unavailable = ref(false)
const code = ref(props.modelValue ?? props.value ?? '')
const positive = (value: number, minimum: number, fallback: number) => Number.isFinite(value) ? Math.max(minimum, Math.round(value)) : fallback
const dimensions = computed(() => ({ width: positive(props.width, 40, 120), height: positive(props.height, 24, 44) }))
const pool = computed(() => Array.from(props.codeArr.map(String).join('')).filter(character => character.trim()))
function color() { return `rgb(${[0, 1, 2].map(() => 40 + Math.floor(Math.random() * 100)).join(',')})` }
function draw() {
  const canvas = canvasRef.value
  if (!canvas) return
  let context: CanvasRenderingContext2D | null = null
  try { context = canvas.getContext('2d') } catch { /* 不支持 Canvas 时显示文本。 */ }
  unavailable.value = !context
  if (!context) return
  const { width, height } = dimensions.value
  const ratio = Math.min(3, window.devicePixelRatio || 1)
  canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio)
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.fillStyle = '#f5f7fa'; context.fillRect(0, 0, width, height)
  const letters = Array.from(code.value)
  const step = width / (letters.length + 1)
  context.font = `bold ${Math.min(height * 0.65, step * 1.15)}px sans-serif`
  context.textBaseline = 'middle'; context.textAlign = 'center'
  letters.forEach((letter, index) => { context!.save(); context!.translate(step * (index + 1), height / 2); context!.rotate((Math.random() - 0.5) * 0.5); context!.fillStyle = color(); context!.fillText(letter, 0, 0); context!.restore() })
  for (let index = 0; index < 5; index++) { context.strokeStyle = color(); context.beginPath(); context.moveTo(Math.random() * width, Math.random() * height); context.lineTo(Math.random() * width, Math.random() * height); context.stroke() }
  for (let index = 0; index < 30; index++) { context.fillStyle = color(); context.fillRect(Math.random() * width, Math.random() * height, 1, 1) }
}
function generateCode() {
  const characters = pool.value.length ? pool.value : Array.from('abcdefghijkmnpqrstuvwxyzABCEFGHJKLMNPQRSTWXYZ1234567890')
  const length = Math.min(12, positive(props.length, 1, 4))
  const value = Array.from({ length }, () => characters[Math.floor(Math.random() * characters.length)]).join('')
  code.value = props.uppercase ? value.toUpperCase() : value
  draw(); emit('update:modelValue', code.value); emit('update:value', code.value); emit('change', code.value)
  return code.value
}
function compare(value: string): boolean {
  if (!value || !code.value) return false
  return props.caseSensitive ? value === code.value : value.toLowerCase() === code.value.toLowerCase()
}
onMounted(() => { if (code.value) draw(); else generateCode() })
watch(() => props.modelValue ?? props.value, value => { if (value !== undefined && value !== code.value) { code.value = value; if (value) draw(); else generateCode() } }, { flush: 'post' })
watch([() => pool.value.join(''), () => props.uppercase, () => props.length], generateCode)
watch(dimensions, draw)
defineExpose<DzsIdentifyingCodeCanvansExpose>({ canvasRef, generateCode, getCode: () => code.value, compare })
</script>
