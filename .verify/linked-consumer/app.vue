<script setup lang="ts">
const click = (event: MouseEvent) => console.log(event.clientX)
</script>
<template>
  <dzs-button type="primary" loading-text="提交中" plain @click="click">全局类型</dzs-button>
  <!-- @vue-expect-error -->
  <dzs-button size="invalid-size">类型必须报错</dzs-button>
</template>
