<script setup lang="ts">
import { ref } from 'vue'

const reset = ref(0)
</script>

<template>
  <div class="demo-box">
    <div class="demo-row">
      <dzs-button @click="reset++">复位</dzs-button>
      <span>在虚线框内拖动色块</span>
    </div>
    <div class="drag-area">
      <div :key="reset" v-dzs-draggable.parent class="drag-target">拖动我</div>
    </div>
  </div>
</template>

<style scoped>
.drag-area {
  display: grid;
  place-items: center;
  height: 200px;
  border: 1px dashed var(--el-border-color);
  border-radius: 8px;
  background: var(--el-fill-color-lighter);
}
.drag-target {
  padding: 14px 28px;
  border-radius: 8px;
  background: var(--el-color-primary);
  color: #fff;
  font-weight: 600;
  box-shadow: var(--el-box-shadow-light);
}
</style>
