<script setup lang="ts">
import { ref } from 'vue'
import { DzsVerificationCodeInput } from '../../src/components/dzs-verification-code-input'
import type { DzsVerificationCodeType } from 'dzs-ui/dzs-verification-code-input'

defineProps<{ configurable?: boolean }>()
const code = ref('')
const length = ref(6)
const type = ref<DzsVerificationCodeType>('alphanumeric')
const position = ref<'bottom' | 'right'>('bottom')
const seconds = ref(60)
const status = ref('')

async function verify(code: string) {
  status.value = '正在验证…'
  await new Promise((resolve) => setTimeout(resolve, 450))
  return code === '0428'
}
async function send() {
  await new Promise((resolve) => setTimeout(resolve, 450))
  status.value = '已模拟发送，倒计时结束后可再次发送。'
}
</script>

<template>
  <div class="vp-raw">
    <template v-if="configurable">
      <div class="demo-row controls">
        <label
          >位数
          <select v-model="length">
            <option v-for="n in 12" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <label
          >输入类型
          <select v-model="type">
            <option value="number">纯数字</option>
            <option value="alphanumeric">字母与数字</option>
            <option value="text">不限制</option>
          </select>
        </label>
        <label
          >按钮位置
          <select v-model="position">
            <option value="bottom">底部</option>
            <option value="right">右侧</option>
          </select>
        </label>
        <label
          >倒计时
          <select v-model="seconds">
            <option v-for="n in [5, 30, 60]" :key="n" :value="n">{{ n }} 秒</option>
          </select>
        </label>
      </div>
      <DzsVerificationCodeInput
        v-model="code"
        :length="length"
        :type="type"
        show-send
        :send-position="position"
        :countdown="seconds"
        :send-fun="send"
      />
    </template>
    <DzsVerificationCodeInput
      v-else
      v-model="code"
      :verify-fun="verify"
      @change="status = ''"
      @verify-success="status = '验证通过'"
      @verify-error="status = '验证码不正确，请重新输入。'"
    />
    <div class="demo-status" role="status">
      {{ status || (configurable ? '点击发送验证码，体验倒计时。' : '输入或粘贴 0428，填满后自动验证。') }}
    </div>
  </div>
</template>

<style scoped>
.controls label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.controls select {
  appearance: auto;
  padding: 4px 6px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  color: var(--vp-c-text-1);
}
</style>
