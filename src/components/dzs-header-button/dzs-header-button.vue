<template>
  <div class="dzs-header-button dzs-header-btn-box" :class="labelPosition">
    <slot name="left" />
    <dzs-button v-if="getRules('add')" type="primary" @click="exportMethod('add')">
      <template #icon-left><span aria-hidden="true">＋</span></template>添加
    </dzs-button>
    <el-popover v-if="getRules('import')" placement="bottom" :width="400" trigger="click">
      <dzs-upload-file :file-type="['xls', 'xlsx']" v-bind="uploadProps" :action="uploadProps.action || action" @change="changeFile" />
      <template #reference><dzs-button type="primary"><template #icon-left><span aria-hidden="true">↑</span></template>导入</dzs-button></template>
    </el-popover>
    <dzs-button v-if="getRules('delete')" type="danger" :disabled="isBatchDelete || confirming" @click="batchDelete">
      <template #icon-left><span aria-hidden="true">×</span></template>删除全部
    </dzs-button>
    <dzs-button v-if="getRules('export')" type="primary" @click="exportMethod('export')">
      <template #icon-left><span aria-hidden="true">↓</span></template>导出
    </dzs-button>
    <el-dropdown v-if="getRules(['export-all', 'export-current', 'export-select'])" @command="exportMethod">
      <dzs-button type="primary" aria-label="选择导出范围"><template #icon-left><span aria-hidden="true">↓</span></template>导出<template #icon-right><span aria-hidden="true">⌄</span></template></dzs-button>
      <template #dropdown><el-dropdown-menu>
        <el-dropdown-item v-if="getRules('export-all')" command="exportAll">导出全部</el-dropdown-item>
        <el-dropdown-item v-if="getRules('export-current')" command="exportCurrent">导出当前页面</el-dropdown-item>
        <el-dropdown-item v-if="getRules('export-select')" command="exportSelect">导出选中</el-dropdown-item>
      </el-dropdown-menu></template>
    </el-dropdown>
    <slot />
    <slot name="right" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import { DzsButton } from '../dzs-button'
import { DzsUploadFile } from '../dzs-upload-file'
import type { DzsUploadFileItem } from '../dzs-upload-file'
import type { DzsHeaderButtonAction, DzsHeaderButtonExpose, DzsHeaderButtonProps, DzsHeaderButtonRule } from './types'

defineOptions({ name: 'DzsHeaderButton' })
const props = withDefaults(defineProps<DzsHeaderButtonProps>(), {
  labelPosition: 'right', action: '#', isBatchDelete: false, uploadProps: () => ({}),
  rules: () => ['add', 'import', 'export', 'export-all', 'export-current', 'export-select', 'delete'],
})
const emit = defineEmits<{
  (event: 'add' | 'export' | 'exportAll' | 'exportCurrent' | 'exportSelect' | 'batchDelete'): void
  (event: 'btnClick', action: DzsHeaderButtonAction): void
  (event: 'changeFile', files: DzsUploadFileItem[]): void
}>()
const confirming = ref(false)
function getRules(rule: DzsHeaderButtonRule | DzsHeaderButtonRule[]) {
  return Array.isArray(rule) ? rule.some(item => props.rules.includes(item)) : props.rules.includes(rule)
}
function exportMethod(action: DzsHeaderButtonAction) {
  emit(action)
  emit('btnClick', action)
}
function changeFile(files: DzsUploadFileItem[]) {
  // Vue 3 会匹配 camelCase 与 kebab-case 监听器，只发一次，避免业务接口执行两次。
  emit('changeFile', files)
}
async function batchDelete() {
  if (props.isBatchDelete || confirming.value || !getRules('delete')) return
  confirming.value = true
  try {
    await ElMessageBox.confirm('是否要删除这些内容？', '确认删除', { confirmButtonText: '删除', cancelButtonText: '取消', type: 'warning' })
    exportMethod('batchDelete')
  } catch { /* 取消或关闭确认框时不触发删除。 */ }
  finally { confirming.value = false }
}
defineExpose<DzsHeaderButtonExpose>({ getRules, exportMethod, batchDelete })
</script>
