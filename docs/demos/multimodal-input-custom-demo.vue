<script setup lang="ts">
import { ref } from 'vue'
import { DzsMultimodalInput } from '../../src/components/dzs-multimodal-input'
import { DzsButton } from '../../src/components/dzs-button'
import type { DzsMentionContext, DzsMultimodalInputExpose } from 'dzs-ui/dzs-multimodal-input'

const input = ref<DzsMultimodalInputExpose>()
const text = ref('')
const custom = ref(false)
const result = ref('输入 @ 试试自定义功能面板。')
function choose(context: DzsMentionContext) {
  context.select({ value: 'calendar', label: '日程' })
}
</script>

<template>
  <div class="demo-box vp-raw">
    <div class="demo-row">
      <label><input v-model="custom" type="checkbox" />隐藏箭头，使用自己的发送按钮</label>
    </div>
    <DzsMultimodalInput
      ref="input"
      v-model="text"
      :max-length="40"
      show-word-limit
      :show-send="!custom"
      @send="(payload) => (result = '已发送 ' + payload.text + '，附件 ' + payload.files.length + ' 个')"
    >
      <template #mention="context">
        <DzsButton text type="primary" @click="choose(context)">查看日程</DzsButton>
        <DzsButton text @click="context.close()">取消</DzsButton>
      </template>
      <template #left>
        <DzsButton size="small" text @click="input?.clear()">清空</DzsButton>
      </template>
      <template #send-icon>➤</template>
      <template #after-send="{ canSend, send }">
        <DzsButton v-if="custom" type="primary" :disabled="!canSend" @click="send()">发送消息</DzsButton>
      </template>
    </DzsMultimodalInput>
    <div class="demo-status" aria-live="polite">{{ result }}</div>
  </div>
</template>
