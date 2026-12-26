<template>
  <button v-show="visible" type="button" class="dzs-backtop back-top" aria-label="返回顶部" :style="{ right: cssSize(right), bottom: cssSize(bottom) }" @click="clicked">
    <slot><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 15 7-7 7 7z" fill="currentColor" /></svg></slot>
  </button>
</template>
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { cssSize } from '../shared/content'
import type { DzsBacktopExpose, DzsBacktopProps } from './types'
defineOptions({ name: 'DzsBacktop' })
const props = withDefaults(defineProps<DzsBacktopProps>(), { target: 'body', visibilityHeight: 100, duration: 400, right: 20, bottom: 20 })
const emit = defineEmits<{ (event: 'click', eventValue: MouseEvent): void; (event: 'backtop'): void }>()
const visible = ref(false)
let element: HTMLElement | null = null
let listener: HTMLElement | Window | undefined
let frame = 0
function stop() { if (frame) cancelAnimationFrame(frame); frame = 0 }
function measure() { visible.value = (element?.scrollTop ?? 0) > props.visibilityHeight }
function unbind() { listener?.removeEventListener('scroll', measure); listener?.removeEventListener('wheel', stop); listener?.removeEventListener('touchstart', stop); stop() }
function refresh() {
  unbind(); element = null; listener = undefined
  try { element = typeof props.target === 'string' ? document.querySelector<HTMLElement>(props.target) : props.target ?? document.documentElement } catch { /* 无效选择器不打断页面。 */ }
  if (element === document.body || element === document.documentElement) { element = (document.scrollingElement as HTMLElement | null) ?? document.documentElement; listener = window } else listener = element ?? undefined
  listener?.addEventListener('scroll', measure, { passive: true }); listener?.addEventListener('wheel', stop, { passive: true }); listener?.addEventListener('touchstart', stop, { passive: true }); measure()
}
function backToTop() {
  stop()
  if (!element) return
  const target = element
  const start = target.scrollTop
  const duration = Math.max(0, props.duration)
  if (!duration || !start) { target.scrollTop = 0; measure(); return }
  const began = performance.now()
  const animate = (now: number) => { const progress = Math.max(0, Math.min(1, (now - began) / duration)); target.scrollTop = start * (1 - progress) ** 3; measure(); if (progress < 1) frame = requestAnimationFrame(animate); else frame = 0 }
  frame = requestAnimationFrame(animate)
}
function clicked(event: MouseEvent) { backToTop(); emit('click', event); emit('backtop') }
onMounted(refresh)
watch(() => props.target, refresh, { flush: 'post' })
watch(() => props.visibilityHeight, measure)
onBeforeUnmount(unbind)
defineExpose<DzsBacktopExpose>({ backToTop, refresh })
</script>
