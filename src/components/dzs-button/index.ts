import Button from './dzs-button.vue'
import { withInstall } from '../../install'

export const DzsButton = withInstall(Button, 'DzsButton')
export default DzsButton
export type { DzsButtonProps, DzsButtonType, DzsButtonSize, DzsButtonExpose } from './types'
