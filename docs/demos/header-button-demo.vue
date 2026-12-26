<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DzsHeaderButtonAction, DzsHeaderButtonRule } from '../../src'
const props = withDefaults(defineProps<{ variant?: 'basic' | 'permissions' | 'slots' }>(), { variant: 'basic' })
const disabled = ref(false)
const count = ref(0)
const status = ref('点击操作查看事件；导入只选择本地 Excel，不发送请求。')
const rules = computed<DzsHeaderButtonRule[]>(() => props.variant === 'permissions' ? ['export-current', 'export-select'] : props.variant === 'slots' ? [] : ['add', 'import', 'delete', 'export'])
function log(action: DzsHeaderButtonAction) { status.value = `第 ${++count.value} 次操作：${action}（演示不修改业务数据）` }
</script>

<template>
  <div class="demo-box">
    <label v-if="variant === 'basic'" class="demo-row"><input v-model="disabled" type="checkbox" />禁用批量删除</label>
    <dzs-header-button :rules="rules" label-position="left" :is-batch-delete="disabled" :upload-props="{ autoUpload: false }" @btn-click="log" @change-file="status = '已选择 ' + $event.length + ' 个文件'">
      <template v-if="variant === 'slots'" #left><span>当前选中 3 条</span></template>
      <dzs-button v-if="variant === 'slots'" type="primary" plain @click="status = '已刷新（模拟）'">刷新</dzs-button>
      <template v-if="variant === 'slots'" #right><span>自定义操作区</span></template>
    </dzs-header-button>
    <div class="demo-status" aria-live="polite">{{ status }}</div>
  </div>
</template>
