import Component from './dzs-article-item.vue'
import { withInstall } from '../../install'
export const DzsArticleItem = withInstall(Component, 'DzsArticleItem')
export default DzsArticleItem
export type { DzsArticleInfo, DzsArticleItemProps, DzsArticleImageEvent, DzsArticleItemExpose } from './types'
