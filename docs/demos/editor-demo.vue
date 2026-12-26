<script setup lang="ts">
import { ref } from 'vue'

withDefaults(defineProps<{ variant?: 'basic' | 'manual' | 'dark'; themeDark?: boolean }>(), { variant: 'basic', themeDark: false })
const dark = ref(true)
const value = ref('<h2>本地富文本编辑器</h2><p>无需 Tiny Cloud API key，可以输入内容、插入图片、编辑表格和导入 Word。</p>')
const readonly = ref(false)
const status = ref('等待保存')
const failure = ref('')
</script>

<template>
  <div class="demo-box migration-demo">
    <div class="demo-row"><label><input v-model="readonly" type="checkbox" />只读模式</label><span class="migration-note">{{ variant === 'manual' ? '关闭实时保存，点击保存后同步绑定值。' : '资源来自当前组件包，不请求 Tiny Cloud。' }}</span></div>
    <div v-if="variant === 'dark'" class="demo-row"><el-switch v-model="dark" active-text="暗黑模式" /></div>
    <dzs-editor v-model="value" :dark="variant === 'dark' ? dark : themeDark" :height="360" :readonly="readonly" :auto-save="variant !== 'manual'" :toolbar="variant === 'manual' ? 'undo redo save | bold italic | bullist numlist | link image | importword code' : undefined" @ready="failure = ''" @save="status = '保存成功，共 ' + $event.length + ' 个字符'" @error="failure = $event.message" />
    <div class="demo-status" aria-live="polite">{{ failure || status }}</div>
    <details class="migration-html"><summary>查看当前绑定的 HTML</summary><pre>{{ value }}</pre></details>
  </div>
</template>
