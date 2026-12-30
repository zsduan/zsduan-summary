<template>
  <div ref="root" class="dzs-table dzs-table-wrop" :class="[$attrs.class, density && 'dzs-table--' + density]" :style="$attrs.style as Record<string, string>">
    <div class="dzs-table__body list-wrop">
      <div class="dzs-table__main">
        <el-table v-if="visibleHeaders.length" ref="tableRef" v-loading="loading" v-bind="nativeTableProps()" :data="tableData" class="dzs-table__native" @selection-change="selectionChanged">
          <el-table-column v-if="showCheckbox" type="selection" :width="55" v-bind="selectionOption" :selectable="selectable" />
          <table-column v-for="(column, index) in visibleHeaders" :key="columnId(column, index)" :item="column" :slots="slots" />
          <slot />
          <el-table-column v-if="showOperation && (operation.length || slots.button)" v-bind="actionColumn">
            <template #default="scope">
              <div class="dzs-table__actions">
                <dzs-button v-for="(action, index) in operation" :key="action + index" text type="primary" @click.stop="runAction(action, scope.row)">{{ actionText(action) }}</dzs-button>
                <slot name="button" v-bind="scope" />
              </div>
            </template>
          </el-table-column>
          <template v-for="(_, name) in nativeSlots()" #[name]="scope"><slot :name="name" v-bind="scope || {}" /></template>
        </el-table>
        <div v-else class="dzs-table__empty" :style="{ minHeight: height ? cssSize(height) : '120px' }"><slot name="no-columns">你还没设置数据显示</slot></div>
      </div>
      <table-sider v-if="showSider && tableHeader.length" :columns="tableHeader" :hidden="hiddenColumns" :show-siders="showSiders" :search-key="searchKey" :query="query" :density="density"
        @search="search($event)" @search-key="search(query, $event)" @column="toggleColumn" @density="setDensity" />
    </div>
    <div v-if="showPage && total > Math.min(maxSize, size)" class="dzs-table__footer table-footer" :class="footerPosition">
      <slot name="pagination-before" />
      <el-pagination v-bind="pageOptions" :current-page="page" :page-size="size" :total="total" @update:current-page="changePage" @update:page-size="changeSize" />
      <slot name="pagination-after" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, toRaw, useAttrs, useSlots, watch } from 'vue'
import { ElMessage, vLoading } from 'element-plus'
import { DzsButton } from '../dzs-button'
import { cssSize } from '../shared/content'
import { deepClone } from '../../tools/deep-clone'
import TableColumn from './dzs-table-column.vue'
import TableSider from './dzs-table-sider.vue'
import { cellValue, columnId, filterColumns, filterRows, exceedsSearchLimit, hiddenBySelection, leafColumns, walkRows } from './helpers'
import type { DzsTableChange, DzsTableDensity, DzsTableExpose, DzsTableInstance, DzsTableOperation, DzsTablePageChange, DzsTableProps, DzsTableRow, DzsTableStatus, TableHeader } from './types'

defineOptions({ name: 'DzsTable', inheritAttrs: false })
const props = withDefaults(defineProps<DzsTableProps>(), {
  tableHeader: () => [], list: () => [], operation: () => [], operationOption: () => ({}), tableOptions: () => ({}), selectionOption: () => ({}), paginationOptions: () => ({}),
  showCheckbox: false, showOperation: true, showPage: true, showSider: true, showSiders: () => ['search', 'column', 'height'], forceSearch: false,
  maxSize: 10, total: 0, footerPosition: 'right', loading: false, border: false,
})
const emit = defineEmits<{
  (event: 'change', change: DzsTableChange): void
  (event: 'onPageChange', change: DzsTablePageChange): void
  (event: 'sizeChange' | 'currentChange' | 'update:currentPage' | 'update:pageSize', value: number): void
  (event: 'selectionChange' | 'siderSearch', rows: DzsTableRow[]): void
  (event: 'onEdit' | 'onDetails' | 'onDelete', row: DzsTableRow): void
  (event: 'onSiderChange', columns: TableHeader[]): void
  (event: 'heightChange', density: DzsTableDensity): void
  (event: 'onFormBoxWidthChange', width: number): void
}>()
const attrs = useAttrs()
const slots = useSlots()
const root = ref<HTMLElement>()
const tableRef = ref<DzsTableInstance>()
const clonedRows = shallowRef<DzsTableRow[]>([])
const source = computed(() => props.lightweight ? props.list : clonedRows.value)
const hiddenColumns = ref(new Set<string>())
const density = ref<DzsTableDensity>('')
const query = ref('')
const searchKey = ref('')
const width = ref(0)
const configuredPage = computed(() => props.currentPage ?? Number(props.paginationOptions.currentPage ?? props.paginationOptions['current-page'] ?? 1))
const configuredSize = computed(() => props.pageSize ?? Number(props.paginationOptions.pageSize ?? props.paginationOptions['page-size'] ?? props.maxSize))
const page = ref(configuredPage.value)
const size = ref(configuredSize.value)
let observer: ResizeObserver | undefined
let configuredVisibility = new Map<string, boolean | undefined>()
watch(() => props.lightweight ? null : props.list, rows => {
  clonedRows.value = rows ? deepClone(rows) : []
}, { deep: true, immediate: true })
watch(configuredPage, value => { page.value = value })
watch(configuredSize, value => { size.value = value })
watch(() => props.tableHeader, columns => {
  const next = new Set<string>()
  const visibility = new Map<string, boolean | undefined>()
  function collect(items: TableHeader[], parent = '') {
    items.forEach((column, index) => {
      const key = columnId(column, index, parent)
      const unchanged = configuredVisibility.has(key) && configuredVisibility.get(key) === column.isShow
      if (unchanged ? hiddenColumns.value.has(key) : column.isShow === false) next.add(key)
      visibility.set(key, column.isShow)
      if (column.children) collect(column.children, key + '/')
    })
  }
  collect(columns)
  configuredVisibility = visibility
  hiddenColumns.value = next
  const searchable = leafColumns(columns).filter(column => column.key || column.props?.prop)
  if (!searchable.some(column => (column.key ?? column.props?.prop) === searchKey.value)) searchKey.value = searchable[0]?.key ?? String(searchable[0]?.props?.prop ?? '')
}, { deep: true, immediate: true })
const visibleHeaders = computed(() => filterColumns(props.tableHeader, hiddenColumns.value))
// 最后一列隐藏时内表会卸载，先由内表通知父级清空选择。
watch(() => visibleHeaders.value.length, count => {
  if (!count && getSelectionRows().length) clearSelection()
})
const treeChildren = computed(() => {
  const tree = attrs.treeProps ?? attrs['tree-props'] ?? props.tableOptions.treeProps ?? props.tableOptions['tree-props']
  return String((tree as { children?: string } | undefined)?.children || 'children')
})
const tableData = computed(() => filterRows(source.value, searchKey.value, query.value, treeChildren.value))
const actionColumn = computed(() => ({ label: '操作', width: Math.max(140, props.operation.length * 56 + (slots.button ? 80 : 20)), ...props.operationOption }))
const pageOptions = computed(() => ({ background: false, layout: width.value > 0 && width.value <= 768 ? 'sizes, total, prev, next' : 'total, sizes, prev, pager, next, jumper', pageSizes: [...new Set([size.value, props.maxSize, props.maxSize * 2, props.maxSize * 4])].sort((a, b) => a - b), ...props.paginationOptions }))
function nativeTableProps(): Record<string, unknown> {
  const result: Record<string, unknown> = { stripe: true, border: props.border, ...props.tableOptions, ...attrs }
  delete result.class; delete result.style
  if (props.height !== undefined) result.height = props.height
  return result
}
function nativeSlots() { return Object.fromEntries(Object.entries(slots).filter(([name]) => ['empty', 'append'].includes(name))) }
function change(status: DzsTableStatus, title: string, data: DzsTableRow | number) { const event = { status, title, data }; emit('change', event) }
function changePage(value: number) {
  if (page.value === value) return
  page.value = value; emit('update:currentPage', value)
  change('page', '页码改变', value); emit('onPageChange', { status: 'page', title: '页码改变', data: value }); emit('currentChange', value)
}
function changeSize(value: number) {
  if (size.value === value) return
  size.value = value; emit('update:pageSize', value)
  change('size', '选择条数改变', value); emit('onPageChange', { status: 'size', title: '选择条数改变', data: value }); emit('sizeChange', value)
}
function onEdit(row: DzsTableRow) { change('edit', '编辑', row); emit('onEdit', row) }
function onDetails(row: DzsTableRow) { change('details', '详情', row); emit('onDetails', row) }
function onDel(row: DzsTableRow) { change('delete', '删除', row); emit('onDelete', row) }
function runAction(action: DzsTableOperation, row: DzsTableRow) { if (action === 'edit') onEdit(row); else if (action === 'detail') onDetails(row); else onDel(row) }
function actionText(action: DzsTableOperation) { return action === 'edit' ? '编辑' : action === 'detail' ? '详情' : '删除' }
function selectable(row: DzsTableRow, index: number) {
  const check = props.selectionOption.selectable
  return typeof check === 'function' ? Boolean(check(row, index)) : row.selectable !== false
}
function selectionChanged(rows: DzsTableRow[]) { emit('selectionChange', rows) }
function clearSelection() { tableRef.value?.clearSelection() }
function getSelectionRows(): DzsTableRow[] { return tableRef.value?.getSelectionRows() ?? [] }
async function setSelection(rows?: DzsTableRow[] | null, selected = true) {
  await nextTick()
  if (!rows) { clearSelection(); return }
  const rowKey = attrs.rowKey ?? attrs['row-key'] ?? props.tableOptions.rowKey ?? props.tableOptions['row-key']
  const identity = (row: DzsTableRow) => {
    if (!rowKey) return toRaw(row)
    const key = typeof rowKey === 'function' ? rowKey(row) : cellValue(row, String(rowKey))
    return key ?? toRaw(row)
  }
  const index = new Map<unknown, { row: DzsTableRow; position: number }>()
  // 勾选按当前筛选结果计算下标，取消时也允许移除保留在筛选结果外的选中行。
  const candidates = selected ? tableData.value : source.value
  let position = 0
  for (const row of walkRows(candidates, treeChildren.value)) {
    const key = identity(row)
    const entry = { row, position: position++ }
    if (!index.has(key)) index.set(key, entry)
  }
  // 原始行和副本只在未筛选的列表中一一对应。
  if (!props.lightweight && !rowKey) {
    const originals = walkRows(props.list, treeChildren.value)
    for (const row of walkRows(source.value, treeChildren.value)) {
      const original = originals.next().value
      const match = index.get(toRaw(row))
      if (original && match) index.set(toRaw(original), match)
    }
  }
  for (const row of rows) {
    const key = identity(row)
    const match = index.get(key)
    if (match && (!selected || selectable(match.row, match.position))) {
      tableRef.value?.toggleRowSelection(match.row, selected)
    }
    index.delete(key)
  }
}
function search(value: string, key = searchKey.value): DzsTableRow[] {
  if (value.trim() && !props.forceSearch && exceedsSearchLimit(source.value, treeChildren.value)) {
    ElMessage.warning('当前数据超过 200 条，已关闭侧栏搜索；需要时可设置 force-search。')
    return tableData.value
  }
  query.value = value; searchKey.value = key
  emit('siderSearch', tableData.value)
  return tableData.value
}
function toggleColumn(key: string, visible: boolean) {
  const next = new Set(hiddenColumns.value)
  if (visible) {
    next.delete(key)
    const column = props.tableHeader.find((item, i) => columnId(item, i) === key)
    if (column?.children && !filterColumns(column.children, next, key + '/').length) {
      for (const id of hiddenBySelection(column.children, new Set(), key + '/')) next.delete(id)
    }
  } else next.add(key)
  hiddenColumns.value = next
  emit('onSiderChange', visibleHeaders.value)
  void nextTick(() => tableRef.value?.doLayout())
}
function setVisibleColumns(keys: string[]) {
  hiddenColumns.value = hiddenBySelection(props.tableHeader, new Set(keys))
  emit('onSiderChange', visibleHeaders.value)
  void nextTick(() => tableRef.value?.doLayout())
}
function setDensity(value: DzsTableDensity) {
  if (!['', 'mini', 'middle', 'max'].includes(value)) return
  density.value = value
  try { localStorage.setItem('dzs-table-height', value) } catch { /* 文件协议/存储不可用时保持本次设置。 */ }
  emit('heightChange', value)
  void nextTick(() => tableRef.value?.doLayout())
}
function measure(value = root.value?.getBoundingClientRect().width ?? 0) { if (value > 0 && width.value !== value) { width.value = value; emit('onFormBoxWidthChange', value) } }
onMounted(() => {
  try { const saved = localStorage.getItem('dzs-table-height'); if (saved && ['mini', 'middle', 'max'].includes(saved)) density.value = saved as DzsTableDensity } catch { /* 使用默认行高。 */ }
  measure()
  if (typeof ResizeObserver !== 'undefined' && root.value) { observer = new ResizeObserver(entries => { if (entries[0]) measure(entries[0].contentRect.width) }); observer.observe(root.value) }
  else window.addEventListener('resize', onResize)
})
function onResize() { measure() }
onBeforeUnmount(() => { observer?.disconnect(); window.removeEventListener('resize', onResize) })
defineExpose<DzsTableExpose>({ tableRef, getTableMethods: () => tableRef.value, setSelection, clearSelection, getSelectionRows, search, setVisibleColumns, setDensity, getTableData: () => deepClone(tableData.value), onEdit, onDetails, onDel })
</script>
