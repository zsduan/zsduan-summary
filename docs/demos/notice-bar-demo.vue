<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsNoticeBar } from '../../src/components/dzs-notice-bar'
import type { DzsNoticeBarExpose } from '../../src'
const notice = ref<DzsNoticeBarExpose>()
const visible = ref(true)
const clicks = ref(0)
</script>
<template>
  <div class="demo-box migration-demo vp-raw">
    <dzs-notice-bar ref="notice" v-model="visible" text="通知栏支持单行省略、多行展示、循环滚动与自定义两侧插槽。" :is-move="true" :speed="9" @notice-click="clicks++" @close="visible = false" />
    <div class="demo-row"><dzs-button @click="notice?.open()">重新打开</dzs-button><dzs-button @click="notice?.closeNoticeBar()">关闭通知</dzs-button><span>内容点击 {{ clicks }} 次</span></div>
    <dzs-notice-bar type="warning" :is-eline="true" text="这是多行通知示例。消息内容可以自然换行，并限制在最多三行内显示，超出部分会自动隐藏。" :show-close-icon="false"><template #left-icon><span aria-hidden="true">⚠</span></template></dzs-notice-bar>
    <dzs-notice-bar type="success" text="自定义关闭图标和图片图标都支持。" img-src="" close-icon="close"><template #right-icon>×</template></dzs-notice-bar>
  </div>
</template>
