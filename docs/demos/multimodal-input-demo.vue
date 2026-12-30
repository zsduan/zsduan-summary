<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { DzsMultimodalInput } from '../../src/components/dzs-multimodal-input'
import type {
  DzsMultimodalInputExpose,
  DzsMultimodalModel,
  DzsMultimodalMessage,
  DzsMultimodalQuality,
  DzsMultimodalShortcut,
} from 'dzs-ui/dzs-multimodal-input'
import type { FileUploadHandler } from 'dzs-ui/dzs-upload-file'

const input = ref<DzsMultimodalInputExpose>()
const message = ref('')
const model = ref('general')
const quality = ref<DzsMultimodalQuality>('high')
const running = ref(false)
const result = ref('发出的消息将在这里显示。附件只在本页模拟上传。')
const models: DzsMultimodalModel[] = [
  { label: '通用模型', value: 'general', description: '适合日常问答与文件分析' },
  { label: '快速模型', value: 'fast', description: '适合简短问题，响应更快', qualities: ['low', 'medium'] },
  { label: '文本模型', value: 'text', description: '适合写作、翻译与润色', qualities: [] },
]
const mentions = [
  { label: '搜索', value: 'search', description: '查找相关资料' },
  { label: '翻译', value: 'translate', description: '将内容翻译成指定语言' },
  { label: '总结', value: 'summary', description: '提取文件中的要点' },
]
const shortcuts: DzsMultimodalShortcut[] = [
  { label: '总结这份文件', value: '总结这份文件，', icon: 'hot' },
  { label: '写推广文案', value: '帮我写一段推广文案，', icon: 'promotion' },
  { label: '帮我润色', value: '帮我润色，' },
  { label: '提取待办事项', value: '提取待办事项，' },
]
const upload: FileUploadHandler = async (file) => {
  await new Promise((resolve) => setTimeout(resolve, 650))
  return { name: file.name, size: file.size }
}
let timer: ReturnType<typeof setTimeout>
function send(payload: DzsMultimodalMessage) {
  const name = models.find((item) => item.value === payload.model)?.label
  const level = payload.quality && { low: '低', medium: '中', high: '高', ultra: '超高' }[payload.quality]
  const summary = [name, level && level + '质量', payload.files.map((file) => file.name).join('、')]
    .filter(Boolean)
    .join(' · ')
  running.value = true
  result.value = '生成中… ' + summary + '\n' + payload.text
  input.value?.clear()
  timer = setTimeout(() => {
    result.value = '已发送 · ' + summary + '\n' + payload.text
    running.value = false
  }, 4000)
}
function stop() {
  clearTimeout(timer)
  running.value = false
  result.value = '已停止生成'
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="demo-box vp-raw">
    <DzsMultimodalInput
      ref="input"
      v-model="message"
      v-model:model="model"
      v-model:quality="quality"
      :shortcuts="shortcuts"
      :models="models"
      show-quality
      :mentions="mentions"
      :max-length="100"
      :upload-fun="upload"
      placeholder="输入消息，键入 @ 选择功能"
      :show-stop="running"
      @send="send"
      @stop="stop"
    >
      <template #before-send="{ canSend }">
        <span v-if="canSend" class="hint">Enter 发送</span>
      </template>
    </DzsMultimodalInput>
    <div class="demo-status" aria-live="polite">{{ result }}</div>
  </div>
</template>

<style scoped>
.hint {
  color: var(--el-text-color-secondary);
  font-size: 12px;
}
@media (max-width: 640px) {
  .hint {
    display: none;
  }
}
</style>
