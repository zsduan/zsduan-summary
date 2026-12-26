<script setup lang="ts">
import { ref } from 'vue'
import { DzsBacktop } from '../../src/components/dzs-backtop'
import { DzsButton } from '../../src/components/dzs-button'
withDefaults(defineProps<{ custom?: boolean }>(), { custom: false })
const box = ref<HTMLElement | null>(null)
function scrollDown() { if (box.value) { box.value.scrollTop = 400; box.value.dispatchEvent(new Event('scroll')) } }
</script>
<template>
  <div class="demo-box vp-raw">
    <div class="demo-row"><dzs-button @click="scrollDown">滚动到下方</dzs-button><span>滚动超过 100px 后显示返回按钮。</span></div>
    <div class="backtop-demo">
      <div ref="box" class="backtop-demo__scroll"><div v-for="index in 15" :key="index" class="backtop-demo__row">第 {{ index }} 行内容</div></div>
      <dzs-backtop :target="box" :right="12" :bottom="12" style="position: absolute"><span v-if="custom">↑ 顶</span></dzs-backtop>
    </div>
  </div>
</template>
<style scoped>
.backtop-demo { position: relative; border: 1px solid var(--el-border-color, #dcdfe6); border-radius: 6px; }
.backtop-demo__scroll { height: 220px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--el-border-color-light) transparent; }
.backtop-demo__row { padding: 16px; border-bottom: 1px solid var(--el-border-color-lighter, #ebeef5); font-size: 14px; }
</style>
