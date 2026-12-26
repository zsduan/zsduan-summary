import type { ComputedRef, Ref } from 'vue'
export type DzsRefreshState = 'idle' | 'pulling' | 'ready' | 'refreshing' | 'success' | 'error'
export type DzsLoadMoreState = 'idle' | 'loading' | 'finished' | 'error'
export interface DzsLoadMoreResult { success?: boolean; finished?: boolean }
export interface DzsRefreshControls { finish(success?: boolean): void; fail(): void }
export interface DzsLoadMoreControls { finish(result?: boolean | DzsLoadMoreResult): void; fail(): void }
export interface DzsPullToRefreshProps {
  height?: string | number
  disabled?: boolean
  enablePullDownRefresh?: boolean
  enableReachBottom?: boolean
  /** 新名称优先，兼容原 onReachBottomDistance。 */
  reachBottomDistance?: number
  onReachBottomDistance?: number
  refreshHeaderHeight?: number
  pullDownRefreshHeight?: number
  refreshBackgroundColor?: string
  successDuration?: number
  finished?: boolean
  onPullDownRefresh?: (controls: DzsRefreshControls) => void | Promise<unknown>
  onReachBottom?: (controls: DzsLoadMoreControls) => void | Promise<unknown>
  refreshFunLoading?: () => void
}
export interface DzsPullToRefreshExpose {
  scrollRef: Ref<HTMLElement | undefined>
  refreshState: Ref<DzsRefreshState>
  loadState: Ref<DzsLoadMoreState>
  distance: Ref<number>
  dragging: Ref<boolean>
  isRefreshing: ComputedRef<boolean>
  isLoadingMore: ComputedRef<boolean>
  refresh(): boolean
  loadMore(): boolean
  finishRefresh(success?: boolean): void
  finishLoadMore(result?: boolean | DzsLoadMoreResult): void
  stopPullDownRefresh(success?: boolean): void
  stopLoadMore(result?: boolean | DzsLoadMoreResult): void
  checkBottom(): void
  reset(): void
}
