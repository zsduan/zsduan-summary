<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useRoute } from 'vitepress'
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { scrollActiveSidebar } from './sidebar-scroll'
import PackageInfo from './package-info.vue'
import { DzsBacktop } from '../../../src/components/dzs-backtop'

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
  <DefaultTheme.Layout>
    <template #home-hero-info-after><PackageInfo /></template>
    <template #layout-bottom>
      <DzsBacktop :key="route.path" :visibility-height="100" :right="24" bottom="max(24px, env(safe-area-inset-bottom))" />
      <footer class="docs-site-footer">
        <nav aria-label="关于我">
          <a href="https://gitee.com/zsduan/" target="_blank" rel="noopener noreferrer">我的开源项目</a>
          <a href="https://github.com/zsduan/zsduan-summary" target="_blank" rel="noopener noreferrer">组件开源地址</a>
          <a href="https://anran233.com" target="_blank" rel="noopener noreferrer">我的博客</a>
        </nav>
        <p>MIT · Copyright © 2026 zsduan</p>
        <div class="docs-site-footer__filing" aria-label="网站备案信息">
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">渝ICP备2023001910号</a>
          <a href="https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=50023402000664" target="_blank" rel="noopener noreferrer">渝公网安备50023402000664号</a>
        </div>
      </footer>
    </template>
  </DefaultTheme.Layout>
</template>
