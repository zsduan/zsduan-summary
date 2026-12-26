<template>
  <div class="dzs-form__clipboard dzs-form-data-copy-and-paste">
    <dzs-button type="primary" text @click="emit('copy')">复制表单数据</dzs-button>
    <dzs-button v-if="!details" type="primary" text :disabled="disabled" @click="emit('paste')">粘贴表单数据</dzs-button>
  </div>
</template>
<script setup lang="ts">
import { DzsButton } from '../dzs-button'
defineProps<{ details: boolean; disabled: boolean }>()
const emit = defineEmits<{ (event: 'copy' | 'paste'): void }>()
</script>
