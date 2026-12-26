export interface DzsArticleInfo {
  title?: string
  desc?: string
  img?: string | string[] | null
  time?: string
  author?: string
  href?: string
  tag?: string[]
  star?: string | number
  isVideo?: boolean
}
export interface DzsArticleItemProps {
  item?: DzsArticleInfo
  placement?: 'top' | 'bottom' | 'left' | 'right'
  num?: number
  scroll?: boolean
  row?: number
  showFooter?: boolean
}
export interface DzsArticleImageEvent { src: string; index: number; event: Event }
export interface DzsArticleItemExpose { retryImages(): void }
