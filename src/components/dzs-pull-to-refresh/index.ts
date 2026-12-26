import Component from './dzs-pull-to-refresh.vue'
import { withInstall } from '../../install'
export const DzsPullToRefresh = withInstall(Component, 'DzsPullToRefresh')
export default DzsPullToRefresh
export type { DzsRefreshState, DzsLoadMoreState, DzsLoadMoreResult, DzsRefreshControls, DzsLoadMoreControls, DzsPullToRefreshProps, DzsPullToRefreshExpose } from './types'
