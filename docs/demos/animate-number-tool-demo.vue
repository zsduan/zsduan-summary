<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import animateNumber from '../../src/tools/animate-number'

const counter = ref<HTMLElement | null>(null)
const runs = ref(0)
let cancelAnimation: (() => void) | undefined
function play() {
  if (!counter.value) return
  cancelAnimation?.()
  counter.value.textContent = '0'
  runs.value += 1
  cancelAnimation = animateNumber({ element: counter.value, start: 0, end: 2026, duration: 1400 })
}
onMounted(play)
onBeforeUnmount(() => cancelAnimation?.())
</script>

<template>
  <div class="animate-number-demo">
    <div class="animate-number-demo__value" ref="counter">0</div>
    <el-button type="primary" @click="play">重新滚动</el-button>
    <span>已播放 {{ runs }} 次；进入页面会自动播放。</span>
  </div>
</template>

<style scoped>
.animate-number-demo { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.animate-number-demo__value { min-width: 150px; color: var(--el-color-danger); font-size: 48px; line-height: 1.2; font-variant-numeric: tabular-nums; }
.animate-number-demo span { color: var(--el-text-color-secondary); font-size: 13px; }
</style>
