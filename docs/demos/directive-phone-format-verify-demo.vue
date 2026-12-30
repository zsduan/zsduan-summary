<script setup lang="ts">
import { ref } from 'vue'

const phone = ref('')
const verifiedPhone = ref('')

function onVerify(digits: string) {
  verifiedPhone.value = digits
}
</script>

<template>
  <div class="demo-box">
    <label>
      <span>联系电话</span>
      <input
        v-model="phone"
        v-phone-format="{ verify: true, callback: onVerify }"
        type="tel"
        inputmode="numeric"
        placeholder="手机、座机或 400 号码"
      />
    </label>
    <div class="demo-status" role="status">
      <div v-if="!phone">等待输入</div>
      <div v-else-if="verifiedPhone">校验通过</div>
      <div v-else>号码不完整或格式有误</div>
      <div>callback 返回值　{{ verifiedPhone || '空' }}</div>
    </div>
  </div>
</template>
