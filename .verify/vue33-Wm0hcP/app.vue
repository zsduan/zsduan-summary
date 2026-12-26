<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from 'dzs-ui/dzs-button'
const loading = ref(false)
function submit(event: MouseEvent) { loading.value = !loading.value; console.log(event.clientX) }
</script>
<template>
  <dzs-button type="primary" :loading="loading" loading-text="提交中" @click="submit">
    <template #icon-left>＋</template>提交<template #icon-right>→</template>
  </dzs-button>
</template>
