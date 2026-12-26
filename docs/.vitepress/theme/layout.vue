<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useRoute } from 'vitepress'
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { scrollActiveSidebar } from './sidebar-scroll'

const route = useRoute()
let frame = 0
let disposed = false

async function revealActiveMenu() {
  await nextTick()
  if (disposed) return
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const sidebar = document.querySelector<HTMLElement>('.VPSidebar')
    if (sidebar) scrollActiveSidebar(sidebar)
  })
}

onMounted(() => {
  void revealActiveMenu()
  window.addEventListener('resize', revealActiveMenu)
})
watch(() => route.path, revealActiveMenu, { flush: 'post' })
onBeforeUnmount(() => {
  disposed = true
  cancelAnimationFrame(frame)
  window.removeEventListener('resize', revealActiveMenu)
})
</script>

<template>
  <DefaultTheme.Layout />
</template>
