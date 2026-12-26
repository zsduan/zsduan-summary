<script setup lang="ts">
import { ref } from 'vue'
import { sendNotification } from '../../src/tools/notification'

const type = ref<'success' | 'warning' | 'info' | 'error'>('info')
const title = ref('zs.duan 的个人总结')
const message = ref('欢迎来到我的个人总结')
const duration = ref(3000)
const position = ref<'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'>('top-right')
const audioUrl = ref('')
const status = ref('可以分别点击下方四种示例；通知类型和位置都可以自行选择。')

async function send(options: { title: string; msg?: string; duration?: number; position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'; audioUrl?: string }) {
  const shown = await sendNotification({ ...options, type: type.value, system: false })
  status.value = shown ? `已显示 ${type.value} 类型页面通知（位置：${options.position ?? 'top-right'}）` : '通知显示失败'
}
</script>

<template>
  <div class="notification-tool-demo">
    <div class="notification-tool-demo__type">
      <span>通知类型</span>
      <el-select v-model="type" aria-label="通知类型">
        <el-option label="普通消息 info" value="info" />
        <el-option label="成功 success" value="success" />
        <el-option label="警告 warning" value="warning" />
        <el-option label="错误 error" value="error" />
      </el-select>
    </div>

    <section>
      <h3>基础用法</h3>
      <div class="notification-tool-demo__row"><el-input v-model="title" aria-label="基础通知标题" /><el-button @click="send({ title })">点击发送</el-button></div>
    </section>

    <section>
      <h3>带有详情信息</h3>
      <div class="notification-tool-demo__row"><el-input v-model="title" aria-label="详情通知标题" /><el-input v-model="message" aria-label="通知详情" /><el-button @click="send({ title, msg: message })">点击发送</el-button></div>
    </section>

    <section>
      <h3>延时时间与位置</h3>
      <div class="notification-tool-demo__row">
        <el-input-number v-model="duration" :min="0" :step="1000" aria-label="通知延时毫秒" />
        <el-select v-model="position" aria-label="通知位置">
          <el-option label="右上 top-right" value="top-right" />
          <el-option label="左上 top-left" value="top-left" />
          <el-option label="右下 bottom-right" value="bottom-right" />
          <el-option label="左下 bottom-left" value="bottom-left" />
        </el-select>
        <el-button @click="send({ title, msg: message, duration, position })">点击发送</el-button>
      </div>
      <p>duration 设置为 0 时通知不会自动关闭；可点击通知右上角关闭。</p>
    </section>

    <section>
      <h3>带有提示音</h3>
      <div class="notification-tool-demo__row"><el-input v-model="audioUrl" placeholder="输入音频 URL（可选）" aria-label="提示音地址" /><el-button @click="send({ title, msg: message, audioUrl: audioUrl || undefined })">点击发送</el-button></div>
    </section>

    <pre class="notification-tool-demo__status" aria-live="polite">{{ status }}</pre>
  </div>
</template>

<style scoped>
.notification-tool-demo { display: grid; gap: 22px; }
.notification-tool-demo__type { display: flex; align-items: center; gap: 12px; }
.notification-tool-demo__type .el-select { width: 220px; }
.notification-tool-demo section { display: grid; gap: 8px; }
.notification-tool-demo h3 { margin: 0; font-size: 16px; }
.notification-tool-demo__row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; align-items: center; }
.notification-tool-demo__row:has(.el-input-number) { grid-template-columns: repeat(2, minmax(0, 1fr)) auto; }
.notification-tool-demo__row:has(.el-input-number) .el-input-number { width: 100%; }
.notification-tool-demo p { margin: 0; color: var(--el-text-color-secondary); font-size: 13px; }
.notification-tool-demo__status { margin: 0; padding: 12px; border-radius: 6px; background: var(--el-fill-color-light); white-space: pre-wrap; }
@media (max-width: 680px) { .notification-tool-demo__row, .notification-tool-demo__row:has(.el-input-number) { grid-template-columns: 1fr; } .notification-tool-demo__type { align-items: flex-start; flex-direction: column; } }
</style>
