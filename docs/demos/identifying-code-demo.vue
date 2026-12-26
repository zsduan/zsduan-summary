<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsIdentifyingCodeCanvans } from '../../src/components/dzs-identifying-code-canvans'
import type { DzsIdentifyingCodeCanvansExpose } from '../../src'
withDefaults(defineProps<{ custom?: boolean }>(), { custom: false })
const code = ref('')
const input = ref('')
const captcha = ref<DzsIdentifyingCodeCanvansExpose>()
const caseSensitive = ref(false)
const message = ref('点击验证码或刷新按钮，生成新验证码。')
function compareInput() { message.value = captcha.value?.compare(input.value) ? '验证成功' : '验证失败' }
function setCaseSensitive(event: Event) { caseSensitive.value = (event.target as HTMLInputElement).checked }
watch(caseSensitive, async () => {
  // 等待新的 prop 传入验证码组件后，再按当前规则比较。
  await nextTick()
  if (input.value) compareInput()
  else message.value = '比较规则已切换，请输入验证码。'
})
</script>
<template>
  <div class="demo-box vp-raw">
    <div class="demo-row"><dzs-identifying-code-canvans ref="captcha" v-model="code" :code-arr="custom ? ['技', '术', '部', '好'] : []" :uppercase="!custom" :case-sensitive="caseSensitive" :width="140" :height="48" @change="message = '验证码已更新，请重新比较。'" /><dzs-button @click="captcha?.generateCode()">刷新验证码</dzs-button></div>
    <div class="demo-row"><input v-model="input" placeholder="输入图片中的验证码" aria-label="验证码输入" /><dzs-button @click="compareInput">比较</dzs-button><label v-if="!custom"><input :checked="caseSensitive" type="checkbox" @change="setCaseSensitive" />区分大小写</label></div>
    <div class="demo-status" aria-live="polite">{{ message }}</div>
  </div>
</template>
