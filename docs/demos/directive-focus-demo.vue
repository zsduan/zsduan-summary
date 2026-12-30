<script setup lang="ts">
import { ref } from 'vue'

const editing = ref(false)
const name = ref('项目周报')
</script>

<template>
  <div class="demo-box">
    <div class="demo-row">
      <input v-if="editing" v-model="name" v-dzs-focus aria-label="文件名" @keydown.enter="editing = false" />
      <strong v-else>{{ name || '未命名' }}</strong>
      <dzs-button type="primary" @click="editing = !editing">{{ editing ? '完成' : '重命名' }}</dzs-button>
    </div>
  </div>
</template>
