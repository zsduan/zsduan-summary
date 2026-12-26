<template>
  <Teleport to="body">
    <div v-if="visible" class="dzs-slide-verification slide-verification-box" role="dialog" aria-modal="true" :aria-label="title" @keydown.esc.stop="close">
      <button class="dzs-slide-verification__backdrop" type="button" aria-label="关闭滑动验证" @click="close" />
      <section class="dzs-slide-verification__dialog slide-verification">
        <header class="dzs-slide-verification__header"><strong>{{ title }}</strong><button type="button" aria-label="关闭" @click="close">×</button></header>
      <div ref="imageBox" class="dzs-slide-verification__image top-box">
          <img :src="imageUrl" class="dzs-slide-verification__background img" alt="滑动拼图背景" draggable="false" />
          <div class="dzs-slide-verification__piece" :style="pieceStyle"><img :src="imageUrl" alt="拼图缺口" draggable="false" :style="pieceImageStyle" /></div>
          <div class="dzs-slide-verification__target" :style="targetStyle" aria-hidden="true" />
          <div v-if="state === 'success'" class="dzs-slide-verification__success success-box"><span aria-hidden="true">✓</span> 验证成功</div>
        </div>
        <div ref="track" class="dzs-slide-verification__track bottom-box" :class="{ 'is-error': state === 'error' }" @pointerup="endDrag" @pointercancel="endDrag">
          <div class="dzs-slide-verification__fill move-box" :style="{ width: `${handleX + handleSize}px` }" />
          <span v-if="state !== 'success'" class="dzs-slide-verification__tip tips">{{ tip }}</span>
          <button type="button" class="dzs-slide-verification__handle btn" :style="{ transform: `translate3d(${handleX}px, -50%, 0)` }" aria-label="拖动滑块完成拼图" :disabled="state === 'success'" @pointerdown.prevent="startDrag" @pointermove.prevent="moveDrag" @lostpointercapture="endDrag">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" /></svg>
          </button>
        </div>
        <div class="dzs-slide-verification__actions"><button type="button" @click="reset">换一张</button><span>验证成功后自动关闭</span></div>
      </section>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import image1 from './assets/1.jpg'
import image2 from './assets/2.jpg'
import image3 from './assets/3.jpg'
import image4 from './assets/4.jpg'
import image5 from './assets/5.jpg'
import type { DzsSlideVerificationExpose, DzsSlideVerificationProps } from './types'
defineOptions({ name: 'DzsSlideVerification' })
const props = withDefaults(defineProps<DzsSlideVerificationProps>(), { modelValue: undefined, isShow: undefined, errorRange: 8, images: () => [image1, image2, image3, image4, image5], puzzleSize: 42, successDelay: 650, title: '安全验证', autoClose: true })
const emit = defineEmits<{
  (event: 'update:modelValue' | 'update:isShow', visible: boolean): void
  (event: 'success' | 'fail' | 'close'): void
}>()
const visible = computed(() => props.modelValue ?? props.isShow ?? false)
const imageBox = ref<HTMLElement>()
const track = ref<HTMLElement>()
const imageUrl = ref('')
const targetX = ref(0)
const targetY = ref(0)
const handleX = ref(0)
const state = ref<'idle' | 'dragging' | 'error' | 'success'>('idle')
const handleSize = 40
let pointerId: number | undefined
let startPointerX = 0
let startHandleX = 0
let pendingPointerX: number | undefined
let frame = 0
let resetTimer: ReturnType<typeof setTimeout> | undefined
let sequence = 0
const tip = computed(() => state.value === 'error' ? '位置不正确，请再试一次' : state.value === 'dragging' ? '拖动到拼图位置' : '拖动滑块完成拼图')
const pieceStyle = computed(() => ({ width: `${props.puzzleSize}px`, height: `${props.puzzleSize}px`, top: `${targetY.value}px`, transform: `translate3d(${handleX.value}px, 0, 0)`, backgroundImage: `url("${imageUrl.value}")` }))
const pieceImageStyle = computed(() => ({ width: `${imageBox.value?.clientWidth ?? 310}px`, height: `${imageBox.value?.clientHeight ?? 174}px`, left: `${-targetX.value}px`, top: `${-targetY.value}px` }))
const targetStyle = computed(() => ({ width: `${props.puzzleSize}px`, height: `${props.puzzleSize}px`, top: `${targetY.value}px`, left: `${targetX.value}px` }))
function numberBetween(min: number, max: number) { return Math.floor(Math.random() * Math.max(1, max - min + 1)) + min }
function init() {
  sequence++
  clearTimeout(resetTimer)
  const images = props.images.length ? props.images : [image1]
  imageUrl.value = images[numberBetween(0, images.length - 1)]
  const width = imageBox.value?.clientWidth || 310
  const height = imageBox.value?.clientHeight || 174
  targetX.value = numberBetween(Math.round(width * .52), Math.max(Math.round(width * .52), width - props.puzzleSize - 10))
  targetY.value = numberBetween(10, Math.max(10, height - props.puzzleSize - 10))
  handleX.value = 0
  state.value = 'idle'
  endDrag()
}
function startDrag(event: PointerEvent) {
  if (event.button !== 0 || state.value === 'success' || !track.value) return
  clearTimeout(resetTimer)
  pointerId = event.pointerId; startPointerX = event.clientX; startHandleX = handleX.value; state.value = 'dragging'
  try { (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId) } catch { /* 部分测试 DOM 不支持指针捕获。 */ }
}
function moveDrag(event: PointerEvent) {
  if (pointerId !== event.pointerId || state.value !== 'dragging' || !track.value) return
  const max = Math.max(0, track.value.clientWidth - handleSize)
  const delta = event.clientX - startPointerX
  pendingPointerX = Math.max(0, Math.min(max, startHandleX + delta))
  if (frame) return
  frame = requestAnimationFrame(() => { frame = 0; if (pendingPointerX !== undefined) handleX.value = pendingPointerX })
}
function endDrag(event?: PointerEvent) {
  if (event && pointerId !== undefined && event.pointerId !== pointerId) return
  pointerId = undefined
  if (frame) cancelAnimationFrame(frame)
  frame = 0
  if (pendingPointerX !== undefined) handleX.value = pendingPointerX
  pendingPointerX = undefined
  if (state.value === 'dragging') void verify()
}
function verify() {
  const id = ++sequence
  if (Math.abs(handleX.value - targetX.value) <= Math.max(0, props.errorRange)) {
    state.value = 'success'; emit('success')
    if (props.autoClose) resetTimer = setTimeout(() => { if (id === sequence) close() }, Math.max(0, props.successDelay))
    return true
  }
  state.value = 'error'; emit('fail')
  resetTimer = setTimeout(() => { if (id === sequence) { handleX.value = 0; state.value = 'idle' } }, 260)
  return false
}
function reset() { init() }
function close() { clearTimeout(resetTimer); sequence++; endDrag(); emit('update:modelValue', false); emit('update:isShow', false); emit('close') }
watch(visible, open => { if (open) void nextTick(init); else { clearTimeout(resetTimer); sequence++; endDrag() } }, { immediate: true, flush: 'post' })
watch(() => props.images, () => { if (visible.value) init() })
onBeforeUnmount(() => { clearTimeout(resetTimer); if (frame) cancelAnimationFrame(frame); sequence++ })
defineExpose<DzsSlideVerificationExpose>({ show: () => emit('update:modelValue', true), close, reset, verify })
</script>
