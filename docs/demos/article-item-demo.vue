<script setup lang="ts">
import { computed, ref } from 'vue'
import { DzsArticleItem } from '../../src/components/dzs-article-item'
import { DzsButton } from '../../src/components/dzs-button'
import type { DzsArticleItemExpose, DzsArticleItemProps } from '../../src'
const props = withDefaults(defineProps<{ variant?: 'basic' | 'placement' | 'scroll' | 'video' | 'error' | 'slots' }>(), { variant: 'basic' })
const cover = 'https://anran233.com/img/file-1782977721431.png'
const placement = ref<NonNullable<DzsArticleItemProps['placement']>>('left')
const broken = ref(true)
const article = ref<DzsArticleItemExpose>()
const status = ref('点击卡片查看事件。')
const item = computed(() => ({ title: '记录开发中的小发现', desc: '把日常开发中值得记录的细节整理成文章。支持多图展示、横向滚动、四种图片位置，以及自定义顶部和底部内容。', img: props.variant === 'error' ? [broken.value ? 'data:image/png;base64,broken' : cover] : Array.from({ length: props.variant === 'video' ? 1 : 5 }, () => cover), author: 'zsduan', time: '2026-12-25', tag: ['Vue 3', '组件库', '更多标签'], star: 22, isVideo: props.variant === 'video' }))
</script>
<template>
  <div class="demo-box migration-demo vp-raw">
    <div v-if="variant === 'placement'" class="demo-row"><label>图片位置 <select v-model="placement"><option v-for="side in ['top', 'bottom', 'left', 'right']" :key="side">{{ side }}</option></select></label></div>
    <div v-if="variant === 'error'" class="demo-row"><dzs-button @click="broken = !broken">{{ broken ? '切换正常图片' : '模拟加载失败' }}</dzs-button><dzs-button @click="article?.retryImages()">重试加载</dzs-button></div>
    <dzs-article-item ref="article" :item="item" :num="3" :placement="variant === 'placement' ? placement : 'bottom'" :scroll="variant === 'scroll'" :show-footer="variant !== 'slots'" :row="2" @click="status = '点击了文章：' + item.title" @image-error="status = '配图加载失败，已显示失败样式。'">
      <template v-if="variant === 'slots'" #header><strong>精选文章 · header 插槽</strong></template>
      <template v-if="variant === 'slots'" #footer><dzs-button text @click.stop="status = '点击了收藏'">自定义底部 · 收藏</dzs-button></template>
    </dzs-article-item>
    <div class="demo-status" style="margin-top: 14px" aria-live="polite">{{ status }}</div>
  </div>
</template>
