<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsNoticeBar } from '../../src/components/dzs-notice-bar'
import { DzsPullToRefresh } from '../../src/components/dzs-pull-to-refresh'
import type { DzsLoadMoreControls, DzsPullToRefreshExpose, DzsRefreshControls } from '../../src'
const component = ref<DzsPullToRefreshExpose>()
const rows = ref(Array.from({ length: 16 }, (_, index) => `列表内容 ${index + 1}`))
const message = ref('桌面可在列表顶部按住鼠标向下拖动；手机可直接下拉。')
const refreshDelay = ref(600)
let loadCount = 0
function refresh(controls: DzsRefreshControls) {
  message.value = '刷新中…请求完成前，刷新区域保持显示。'
  setTimeout(() => { rows.value = [`刚刚刷新 ${new Date().toLocaleTimeString()}`, ...rows.value.slice(0, 15)]; message.value = '刷新成功回调已执行。'; controls.finish() }, refreshDelay.value)
}
function load(controls: DzsLoadMoreControls) {
  message.value = '正在追加下一页…'
  setTimeout(() => {
    const start = rows.value.length
    rows.value.push(...Array.from({ length: 5 }, (_, index) => `列表内容 ${start + index + 1}`))
    loadCount++
    const finished = loadCount >= 3
    message.value = finished ? '已加载最后一页。' : '更多数据已加载。'
    controls.finish({ finished })
  }, 450)
}
</script>
<template>
  <div class="demo-box migration-demo vp-raw">
    <div class="demo-row"><dzs-button @click="component?.refresh()">手动刷新</dzs-button><dzs-button @click="component?.loadMore()">手动加载更多</dzs-button><dzs-button @click="component?.reset(); loadCount = 0">重置状态</dzs-button><label>刷新延迟 <input v-model.number="refreshDelay" type="number" min="0" max="5000" /> ms</label></div>
    <dzs-pull-to-refresh ref="component" height="320px" enable-reach-bottom :reach-bottom-distance="48" :refresh-header-height="72" :on-pull-down-refresh="refresh" :on-reach-bottom="load">
      <template #refresh-header="{ state, progress }"><div class="pull-demo__header"><span v-if="state === 'refreshing'" class="dzs-pull-to-refresh__spinner" /><span>{{ state === 'ready' ? '松开刷新' : state === 'refreshing' ? '正在刷新…' : state === 'success' ? '刷新成功' : '下拉刷新' }}</span><span class="pull-demo__progress">{{ Math.round(progress * 100) }}%</span></div></template>
      <template #load-more="{ state, loadMore: retry }"><button v-if="state === 'error'" class="pull-demo__retry" @click="retry">加载失败，点此重试</button><span v-else-if="state === 'finished'">没有更多内容</span><span v-else-if="state === 'loading'">正在加载…</span><span v-else>向下滚动，接近底部 48px 时加载</span></template>
      <dzs-notice-bar text="支持鼠标拖动、触摸下拉；加载完成由业务函数通知组件。" type="info" :show-close-icon="false" />
      <div v-for="row in rows" :key="row" class="pull-demo__row">{{ row }}</div>
    </dzs-pull-to-refresh>
    <div class="demo-status" aria-live="polite">{{ message }}</div>
  </div>
</template>
<style scoped>
.pull-demo__header { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; height: 100%; }
.pull-demo__progress { color: var(--el-text-color-placeholder); font-size: 12px; }
.pull-demo__row { padding: 14px 16px; border-bottom: 1px solid var(--el-border-color-lighter, #ebeef5); }
.pull-demo__retry { border: 0; background: transparent; color: var(--el-color-primary); cursor: pointer; }
</style>
