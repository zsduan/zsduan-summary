import Dialog from './dzs-dialog.vue'
import { withInstall } from '../../install'
export const DzsDialog = withInstall(Dialog, 'DzsDialog')
export default DzsDialog
export type { DzsDialogProps, DzsDialogOptions, DzsDialogExpose } from './types'
