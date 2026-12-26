import UploadImg from './dzs-upload-img.vue'
import { withInstall } from '../../install'
export const DzsUploadImg = withInstall(UploadImg, 'DzsUploadImg')
export default DzsUploadImg
export type { DzsUploadImgProps, DzsUploadImage, DzsUploadImgExpose, DzsImageValue, ImageUploadHandler } from './types'
