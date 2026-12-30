<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const colors = ['#a7f3d0', '#bfdbfe', '#fecdd3', '#fde68a']
const color = ref(colors[0])
const auto = ref(true)
let timer: number

onMounted(() => {
  timer = window.setInterval(() => {
    if (auto.value) color.value = colors[(colors.indexOf(color.value) + 1) % colors.length]
  }, 2000)
})
onUnmounted(() => window.clearInterval(timer))
</script>

<template>
  <div class="demo-box">
    <div class="demo-row">
      <label>高亮背景 <input v-model="color" type="color" @input="auto = false" /> {{ color }}</label>
      <dzs-button @click="auto = !auto">{{ auto ? '暂停换色' : '自动换色' }}</dzs-button>
    </div>
    <p v-highlight="{ title: 'Vue', background: color }">学习 Vue 3，从创建第一个 Vue 应用开始。</p>
  </div>
</template>
