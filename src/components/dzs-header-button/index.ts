import HeaderButton from './dzs-header-button.vue'
import { withInstall } from '../../install'
export const DzsHeaderButton = withInstall(HeaderButton, 'DzsHeaderButton')
export default DzsHeaderButton
export type { DzsHeaderButtonProps, DzsHeaderButtonRule, DzsHeaderButtonAction, DzsHeaderButtonExpose } from './types'
