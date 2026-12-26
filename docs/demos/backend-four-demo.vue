<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsDialog } from '../../src/components/dzs-dialog'
import { DzsForm } from '../../src/components/dzs-form'
import { DzsHeaderButton } from '../../src/components/dzs-header-button'
import { DzsTable } from '../../src/components/dzs-table'
import { deepClone } from '../../src/tools/deep-clone'
import type { DzsFormData, DzsFormExpose, DzsFormOptions, DzsHeaderButtonAction, DzsHeaderButtonRule, DzsTableChange, DzsTableExpose, DzsTablePageChange, DzsTableRow, TableHeader } from '../../src'

interface UserRow extends Record<string, unknown> {
  id: number
  name: string
  age: number
  gender: '男' | '女'
  address: string
}
type DialogMode = 'add' | 'edit' | 'details'
function initialRows(): UserRow[] {
  return [
    { id: 1, name: '王小虎', age: 18, gender: '男', address: '上海市普陀区金沙江路 1518 弄' },
    { id: 2, name: '王小妞', age: 19, gender: '女', address: '上海市普陀区金沙江路 1519 弄' },
  ]
}
const emptySearch = () => ({ name: '', age: '', gender: '' })
const allRows = ref(initialRows())
const searchValue = ref<DzsFormData>(emptySearch())
const criteria = ref(emptySearch())
const page = ref(1)
const pageSize = ref(5)
const selectedRows = ref<UserRow[]>([])
const tableRef = ref<DzsTableExpose>()
const dialogOpen = ref(false)
const dialogVersion = ref(0)
const mode = ref<DialogMode>('add')
const record = ref<DzsFormData>({})
const formRef = ref<DzsFormExpose>()
const message = ref('操作结果会显示在这里。')
let nextId = 3
const filteredRows = computed(() => allRows.value.filter(row =>
  (!criteria.value.name || row.name.includes(criteria.value.name)) &&
  (!criteria.value.age || row.age === Number(criteria.value.age)) &&
  (!criteria.value.gender || row.gender === criteria.value.gender),
))
const shownRows = computed(() => filteredRows.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value))
const title = computed(() => ({ add: '新增用户', edit: '编辑用户', details: '用户详情' })[mode.value])
const headerRules: DzsHeaderButtonRule[] = ['export-all', 'export-current', 'export-select']
const genders = [{ label: '男', value: '男' }, { label: '女', value: '女' }]
const columns: TableHeader<UserRow>[] = [
  { key: 'id', label: '序号', width: 75 },
  { key: 'name', label: '姓名', props: { minWidth: 120 } },
  { key: 'age', label: '年龄', width: 90 },
  { key: 'gender', label: '性别', width: 90 },
  { key: 'address', label: '地址', props: { minWidth: 240, showOverflowTooltip: true } },
]
const searchOptions: DzsFormOptions = { formProps: { labelWidth: '54px' }, formItem: [
  { key: 'name', label: '姓名', type: 'input', span: 6, props: { clearable: true, placeholder: '请输入姓名' } },
  { key: 'age', label: '年龄', type: 'input', span: 6, props: { clearable: true, inputmode: 'numeric', placeholder: '请输入年龄' } },
  { key: 'gender', label: '性别', type: 'select', span: 6, props: { clearable: true, placeholder: '请选择性别' }, children: genders },
] }
const editorOptions: DzsFormOptions = { formProps: { labelWidth: '72px' }, formItem: [
  { key: 'name', label: '姓名', type: 'input', rules: [{ required: true, whitespace: true, message: '请输入姓名', trigger: 'blur' }], props: { clearable: true, maxlength: 20 } },
  { key: 'age', label: '年龄', type: 'number', rules: [{ required: true, message: '请输入年龄', trigger: 'change' }], props: { min: 0, max: 120, controlsPosition: 'right' } },
  { key: 'gender', label: '性别', type: 'radio', rules: [{ required: true, message: '请选择性别', trigger: 'change' }], children: genders },
  { key: 'address', label: '地址', type: 'textarea', rules: [{ required: true, whitespace: true, message: '请输入地址', trigger: 'blur' }], props: { rows: 3, maxlength: 80, showWordLimit: true } },
] }
function notify(text: string) { message.value = text; ElMessage.info(text) }
function applySearch(data: DzsFormData) {
  criteria.value = { name: String(data.name ?? '').trim(), age: String(data.age ?? '').trim(), gender: String(data.gender ?? '') }
  page.value = 1
  tableRef.value?.clearSelection()
  message.value = `搜索完成：找到 ${filteredRows.value.length} 条记录。`
}
function resetSearch() { criteria.value = emptySearch(); page.value = 1; tableRef.value?.clearSelection(); message.value = '筛选条件已重置。' }
function openEditor(nextMode: DialogMode, row?: UserRow) {
  mode.value = nextMode
  record.value = deepClone(row ?? { name: '', age: 18, gender: '', address: '' })
  dialogVersion.value++
  dialogOpen.value = true
}
async function saveRecord() {
  try {
    const data = await formRef.value?.onSubmit()
    if (!data) return
    const user: UserRow = { id: mode.value === 'add' ? nextId++ : Number(data.id), name: String(data.name).trim(), age: Number(data.age), gender: data.gender === '女' ? '女' : '男', address: String(data.address).trim() }
    allRows.value = mode.value === 'add' ? [...allRows.value, user] : allRows.value.map(row => row.id === user.id ? user : row)
    message.value = `${mode.value === 'add' ? '已新增' : '已保存'}用户：${user.name}`
    if (mode.value === 'add') page.value = Math.max(1, Math.ceil(filteredRows.value.length / pageSize.value))
    dialogOpen.value = false
    ElMessage.success(message.value)
  } catch (error) { const text = error instanceof Error ? error.message : '请完善表单信息'; message.value = text; ElMessage.warning(text) }
}
function headerAction(action: DzsHeaderButtonAction) {
  if (action === 'exportAll') notify(`点击了导出全部（${allRows.value.length} 条）`)
  if (action === 'exportCurrent') notify(`点击了导出当前页（${shownRows.value.length} 条）`)
  if (action === 'exportSelect') notify(`点击了导出选中（${selectedRows.value.length} 条）`)
}
function tableChange(event: DzsTableChange) {
  const data = event.data
  if (typeof data === 'number') return
  const row = allRows.value.find(item => item.id === data.id)
  if (!row) return
  if (event.status === 'edit') openEditor('edit', row)
  if (event.status === 'details') openEditor('details', row)
  if (event.status === 'delete') notify(`点击了删除：${row.name}`)
}
function tableSelection(rows: DzsTableRow[]) { const ids = new Set(rows.map(row => row.id)); selectedRows.value = allRows.value.filter(row => ids.has(row.id)) }
function pageChanged(event: DzsTablePageChange) { if (event.status === 'size') page.value = 1 }
function restoreDemo() {
  allRows.value = initialRows(); nextId = 3; searchValue.value = emptySearch(); criteria.value = emptySearch(); page.value = 1
  tableRef.value?.clearSelection(); selectedRows.value = []; message.value = '已恢复示例数据。'
}
</script>

<template>
  <section class="backend-four vp-raw" aria-label="后台四件套组合示例">
    <dzs-form v-model="searchValue" class="backend-four__search" :options="searchOptions" inline :is-scroll="false" :show-footer="false" :copy-and-paste="false" :anti-shake-time="0" :gutter="16" @on-search="applySearch" @on-reset="resetSearch" />
    <dzs-header-button class="backend-four__toolbar" :rules="headerRules" @btn-click="headerAction">
      <template #left>
        <dzs-button type="primary" @click="openEditor('add')"><template #icon-left>＋</template>新增</dzs-button>
        <dzs-button type="primary" @click="notify('点击了导入')"><template #icon-left>↑</template>导入</dzs-button>
        <dzs-button type="danger" @click="notify('点击了删除全部')"><template #icon-left>×</template>删除全部</dzs-button>
      </template>
    </dzs-header-button>
    <dzs-table ref="tableRef" v-model:current-page="page" v-model:page-size="pageSize" :list="shownRows" :table-header="columns" :total="filteredRows.length" :max-size="5" :table-options="{ rowKey: 'id' }" :operation="['edit', 'delete', 'detail']" :operation-option="{ fixed: 'right', width: 180 }" :selection-option="{ reserveSelection: true }" show-checkbox border @change="tableChange" @selection-change="tableSelection" @on-page-change="pageChanged" />
    <div class="backend-four__status" role="status" aria-live="polite"><span>{{ message }}</span><dzs-button text @click="restoreDemo">恢复示例</dzs-button></div>
    <dzs-dialog v-model="dialogOpen" class="vp-raw" :title="title" width="min(640px, calc(100vw - 32px))" :min-width="280" :options="{ closeOnClickModal: false, destroyOnClose: true }">
      <dzs-form :key="dialogVersion" ref="formRef" v-model="record" :status="mode" :options="editorOptions" :is-scroll="false" :show-footer="false" :copy-and-paste="false" :anti-shake-time="0" />
      <template #footer>
        <div class="backend-four__dialog-footer">
          <dzs-button @click="dialogOpen = false">{{ mode === 'details' ? '关闭' : '取消' }}</dzs-button>
          <dzs-button v-if="mode !== 'details'" type="primary" @click="saveRecord">保存</dzs-button>
        </div>
      </template>
    </dzs-dialog>
  </section>
</template>

<style scoped lang="scss">
.backend-four { display: grid; gap: 16px; min-width: 0; }
.backend-four__search :deep(.el-form-item) { margin-bottom: 0; }
.backend-four__search :deep(.el-row) { row-gap: 12px; }
.backend-four__toolbar { margin-bottom: 0; }
.backend-four__status { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border-radius: 6px; background: var(--el-fill-color-light); color: var(--el-text-color-secondary); font-size: 12px; overflow-wrap: anywhere; }
.backend-four__dialog-footer { display: flex; justify-content: flex-end; gap: 10px; }
</style>
