import type { TableInstance, TableColumnCtx } from 'element-plus'
import type { Ref, VNodeChild } from 'vue'

export type DzsTableRow = Record<string, unknown>
export type DzsTableOperation = 'edit' | 'detail' | 'details' | 'delete' | 'del'
export type DzsTableSider = 'search' | 'column' | 'height'
export type DzsTableDensity = '' | 'mini' | 'middle' | 'max'
export interface DzsTableScope<T extends DzsTableRow = DzsTableRow> {
  row: T
  column: TableColumnCtx<DzsTableRow>
  $index: number
  value: unknown
}
export interface TableHeader<T extends DzsTableRow = DzsTableRow> {
  label?: string
  key?: string
  width?: string | number
  isSlot?: boolean
  isShow?: boolean
  props?: Record<string, unknown>
  children?: TableHeader<T>[]
  /** .vue 可用 h()；配置 JSX 后也可返回 <div>。 */
  render?: { render(row: T, scope: DzsTableScope<T>): VNodeChild }['render']
  renderHeader?: { render(column: TableHeader<T>, scope: { column: TableColumnCtx<DzsTableRow>; $index: number }): VNodeChild }['render']
}
export interface DzsTableProps {
  tableHeader?: TableHeader[]
  list?: DzsTableRow[]
  operation?: DzsTableOperation[]
  operationOption?: Record<string, unknown>
  operationWidth?: number | string
  tableOptions?: Record<string, unknown>
  selectionOption?: Record<string, unknown>
  paginationOptions?: Record<string, unknown>
  showCheckbox?: boolean
  showOperation?: boolean
  showPage?: boolean
  showSider?: boolean
  showSiders?: DzsTableSider[]
  forceSearch?: boolean
  maxSize?: number
  total?: number
  currentPage?: number
  pageSize?: number
  footerPosition?: 'left' | 'center' | 'right'
  loading?: boolean
  height?: number | string
  border?: boolean
}
export type DzsTableStatus = 'size' | 'page' | 'edit' | 'details' | 'delete'
export interface DzsTableChange<T extends DzsTableRow = DzsTableRow> {
  status: DzsTableStatus
  title: string
  data: T | number
  /** 保留 admin 原有字段，与 data 相同。分页请优先使用 onPageChange。 */
  size: T | number
}
export interface DzsTablePageChange { status: 'size' | 'page'; title: string; data: number }
export type DzsTableInstance = TableInstance
export type DzsTableNative = DzsTableInstance & { readonly value: DzsTableInstance | undefined }
export interface DzsTableExpose {
  tableRef: Ref<DzsTableInstance | undefined>
  getTableMethods(): DzsTableNative
  setSelection(rows?: DzsTableRow[] | null, selected?: boolean): Promise<void>
  clearSelection(): void
  getSelectionRows(): DzsTableRow[]
  search(value: string, key?: string): DzsTableRow[]
  setVisibleColumns(keys: string[]): void
  setDensity(value: DzsTableDensity): void
  getTableData(): DzsTableRow[]
  onEdit(row: DzsTableRow): void
  onDetails(row: DzsTableRow): void
  onDel(row: DzsTableRow): void
}
export type operationInstance = DzsTableOperation
export type siderInstance = DzsTableSider
export type tableStatusInstance = DzsTableStatus
export type statusInstance = DzsTableStatus
export interface dzsTableProps<T extends DzsTableRow = DzsTableRow> {
  onChange: (event: DzsTableChange<T>) => void
  change: (event: DzsTableChange<T>) => void
  onPageChange: (event: DzsTablePageChange) => void
  sizeChange: (size: number) => void
  currentChange: (page: number) => void
  selectionChange: (rows: T[]) => void
  onEdit: (row: T) => void
  onDetails: (row: T) => void
  onDelete: (row: T) => void
}
