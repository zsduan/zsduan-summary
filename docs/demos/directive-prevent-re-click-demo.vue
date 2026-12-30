<script setup lang="ts">
import { ref } from 'vue'

const submissions = ref(0)
</script>

<template>
  <div class="demo-box">
    <div class="demo-row">
      <dzs-button v-prevent-re-click="2000" type="primary" @click="submissions++">提交订单</dzs-button>
      <span aria-live="polite">已提交 {{ submissions }} 次</span>
    </div>
  </div>
</template>
