import type { DzsUploadItem, DzsUploadValue, UploadCommonProps, UploadHandler } from '../shared/upload'
export type DzsUploadFileItem = DzsUploadItem
export type DzsFileValue = DzsUploadValue
export type FileUploadHandler = UploadHandler
export interface DzsUploadFileProps extends UploadCommonProps {
  /** 保持原组件单位：字节，默认 5 * 1024 * 1024。 */
  maxSize?: number
  fileType?: string[]
  isPhone?: boolean
  isButton?: boolean
  isOpenTip?: boolean
}
export interface DzsUploadFileExpose {
  submit(): Promise<void>
  clearFiles(): void
  remove(file: DzsUploadFileItem | number | string): void
  getFiles(): DzsUploadFileItem[]
}
