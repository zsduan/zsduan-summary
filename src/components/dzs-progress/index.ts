import Component from './dzs-progress.vue'
import { withInstall } from '../../install'

export const DzsProgress = withInstall(Component, 'DzsProgress')
export default DzsProgress
export type { DzsProgressProps, DzsProgressColor } from './types'
