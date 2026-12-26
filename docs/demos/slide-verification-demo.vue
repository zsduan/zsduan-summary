<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsSlideVerification } from '../../src/components/dzs-slide-verification'
const visible = ref(false)
const errorRange = ref(8)
const result = ref('尚未验证')
</script>
<template>
  <div class="demo-box vp-raw">
    <div class="demo-row"><dzs-button type="primary" @click="visible = true">开始滑动验证</dzs-button><label>成功误差范围 <input v-model.number="errorRange" type="number" min="0" max="30" /> px</label><span>{{ result }}</span></div>
    <dzs-slide-verification v-model="visible" :error-range="errorRange" @success="result = '验证成功'" @fail="result = '验证失败，可重新滑动'" @close="visible = false" />
  </div>
</template>
