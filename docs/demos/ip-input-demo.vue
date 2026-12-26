<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsIpInput } from '../../src/components/dzs-ip-input'
import type { DzsIpInputExpose } from '../../src'
withDefaults(defineProps<{ variant?: 'basic' | 'state' }>(), { variant: 'basic' })
const value = ref('192.168.1.1')
const input = ref<DzsIpInputExpose>()
const disabled = ref(false)
const readonly = ref(false)
const message = ref('支持点号跳段、方向键移动和完整 IPv4 粘贴。')
</script>
<template>
  <div class="demo-box vp-raw">
    <div v-if="variant === 'state'" class="demo-row"><label><input v-model="disabled" type="checkbox" />禁用</label><label><input v-model="readonly" type="checkbox" />只读</label></div>
    <div class="demo-row"><dzs-ip-input ref="input" v-model="value" :disabled="disabled" :readonly="readonly" @invalid="message = '粘贴的内容不是有效 IPv4：' + $event" /><span>当前值：{{ value || '空' }}</span></div>
    <div class="demo-row"><dzs-button @click="value = '10.0.0.1'">回填 10.0.0.1</dzs-button><dzs-button @click="input?.clear()">清空</dzs-button><dzs-button @click="input?.focus()">聚焦第一段</dzs-button><dzs-button @click="message = input?.validate() ? 'IPv4 地址完整有效' : '请填写完整 IPv4 地址'">检查完整性</dzs-button></div>
    <div class="demo-status" aria-live="polite">{{ message }}</div>
  </div>
</template>
