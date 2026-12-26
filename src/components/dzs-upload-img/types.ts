import type { DzsUploadItem, DzsUploadValue, UploadCommonProps, UploadHandler, UploadSuccess } from '../shared/upload'
export type DzsUploadImage = DzsUploadItem
export type DzsImageValue = DzsUploadValue
export type ImageUploadSuccess = UploadSuccess
export type ImageUploadHandler = UploadHandler
export interface DzsUploadImgProps extends UploadCommonProps {
  uploadUrl?: string
  /** Vue 2 上传地址别名。 */
  upFile?: string
  imgWidth?: string | number
  imgHeight?: string | number
  imgStyle?: string
  /** 单张图片最大大小，单位 MB。 */
  maxSize?: number
  imgType?: string
}
export interface DzsUploadImgExpose {
  submit(): Promise<void>
  clearFiles(): void
  remove(file: DzsUploadImage | number | string): void
  preview(file: DzsUploadImage): void
  getFiles(): DzsUploadImage[]
}
