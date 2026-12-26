import type { DzsUploadFileProps } from '../dzs-upload-file'

export type DzsHeaderButtonRule = 'add' | 'import' | 'delete' | 'export' | 'export-all' | 'export-current' | 'export-select'
export type DzsHeaderButtonAction = 'add' | 'export' | 'exportAll' | 'exportCurrent' | 'exportSelect' | 'batchDelete'
export interface DzsHeaderButtonProps {
  labelPosition?: 'left' | 'center' | 'right'
  rules?: DzsHeaderButtonRule[]
  /** 沿用原组件含义：true 时禁用批量删除。 */
  isBatchDelete?: boolean
  action?: string
  /** 传给导入面板中的 dzs-upload-file。 */
  uploadProps?: Partial<DzsUploadFileProps>
}
export interface DzsHeaderButtonExpose {
  getRules(rule: DzsHeaderButtonRule | DzsHeaderButtonRule[]): boolean
  exportMethod(action: DzsHeaderButtonAction): void
  batchDelete(): Promise<void>
}
