<script setup lang="ts">
import { ref } from 'vue'
withDefaults(defineProps<{ variant?: 'basic' | 'legacy' | 'custom' }>(), { variant: 'basic' })
const visible = ref(false)
const legacyVisible = ref(false)
const fullscreen = ref(false)
const status = ref('点击按钮打开弹窗。')
</script>

<template>
  <div class="demo-box">
    <dzs-button type="primary" @click="variant === 'legacy' ? legacyVisible = true : visible = true">{{ variant === 'legacy' ? '使用原 isShow 打开' : variant === 'custom' ? '自定义标题与底部' : '打开弹窗' }}</dzs-button>
    <dzs-dialog v-if="variant === 'legacy'" v-model:is-show="legacyVisible" title="兼容原组件写法" width="60%" height="180px" :options="{ closeOnClickModal: false }" @close="status = 'close：原 isShow 已同步关闭'">
      <p>继续使用 v-model:is-show、width、height 和 options。</p>
      <p>标题可拖动、双击全屏，两侧可调整宽度。</p>
      <template #footer><dzs-button @click="legacyVisible = false">关闭</dzs-button></template>
    </dzs-dialog>
    <dzs-dialog v-else v-model="visible" v-model:fullscreen="fullscreen" title="弹窗示例" :width="600"
      :background-color="variant === 'custom' ? 'var(--el-color-primary-light-9)' : 'transparent'"
      :font-color="variant === 'custom' ? 'var(--el-color-primary)' : 'var(--el-text-color-primary)'"
      @open="status = 'open：弹窗已开始打开'" @closed="status = 'closed：弹窗已关闭'"
      @fullscreen-change="status = $event ? '已进入全屏' : '已恢复窗口'" @resize="status = '宽度：' + Math.round($event) + 'px'">
      <template v-if="variant === 'custom'" #title><strong>自定义标题 · 保留全屏操作</strong></template>
      <p>拖动标题移动窗口，拖动左右边缘调整宽度。</p>
      <p>点击全屏按钮或双击标题，均可切换全屏。</p>
      <p>标题背景和文字颜色仅作用于当前弹窗。</p>
      <template #footer>
        <dzs-button @click="visible = false">取消</dzs-button>
        <dzs-button type="primary" @click="visible = false">确定</dzs-button>
      </template>
    </dzs-dialog>
    <div class="demo-status" style="margin-top: 14px" aria-live="polite">{{ status }}</div>
  </div>
</template>
