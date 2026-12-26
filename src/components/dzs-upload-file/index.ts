import UploadFile from './dzs-upload-file.vue'
import { withInstall } from '../../install'
export const DzsUploadFile = withInstall(UploadFile, 'DzsUploadFile')
export default DzsUploadFile
export type { DzsUploadFileProps, DzsUploadFileExpose, DzsUploadFileItem, DzsFileValue, FileUploadHandler } from './types'
