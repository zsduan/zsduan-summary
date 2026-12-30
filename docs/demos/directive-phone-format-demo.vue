<script setup lang="ts">
import { ref } from 'vue'

const phone = ref('')
const rawPhone = ref('')

function onInput(digits: string) {
  rawPhone.value = digits
}
</script>

<template>
  <div class="demo-box">
    <label>
      <span>手机号</span>
      <input
        v-model="phone"
        v-phone-format="{ callback: onInput }"
        type="tel"
        inputmode="numeric"
        placeholder="138-1234-5678"
      />
    </label>
    <div class="demo-status">
      <div>v-model 显示值　{{ phone || '空' }}</div>
      <div>callback 原始值　{{ rawPhone || '空' }}</div>
    </div>
  </div>
</template>
