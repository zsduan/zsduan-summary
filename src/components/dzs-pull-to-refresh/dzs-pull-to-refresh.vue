<template>
  <div class="dzs-pull-to-refresh refresh-container-box" :style="{ height: cssSize(height) }" :aria-busy="isRefreshing || isLoadingMore">
    <slot name="header" />
    <div ref="scrollRef" class="dzs-pull-to-refresh__scroll refresh-container" :class="{ 'is-dragging': dragging }" @scroll.passive="onScroll" @mousedown="mouseStart" @touchstart.passive="touchStart" @touchmove="touchMove" @touchend="touchEnd" @touchcancel="cancelGesture">
      <div class="dzs-pull-to-refresh__track" :class="{ 'is-dragging': dragging }" :style="{ transform: `translate3d(0, ${safeDistance}px, 0)` }">
        <div class="dzs-pull-to-refresh__header refresh-header" :style="{ height: headerHeight + 'px', backgroundColor: refreshBackgroundColor }" :aria-hidden="safeDistance === 0" role="status">
          <slot name="refresh-header" v-bind="headerScope"><slot name="refreshHeader" v-bind="headerScope"><span v-if="isRefreshing" class="dzs-pull-to-refresh__spinner" aria-hidden="true" /><span>{{ refreshText }}</span></slot></slot>
        </div>
        <div ref="contentRef" class="dzs-pull-to-refresh__content"><slot /></div>
        <div v-if="enableReachBottom" class="dzs-pull-to-refresh__footer load-more" role="status">
          <slot name="load-more" :state="effectiveLoadState" :loading="isLoadingMore" :finished="hasFinished" :load-more="loadMore" :finish="finishLoadMore">
            <slot name="loadMore" :state="effectiveLoadState" :loading="isLoadingMore" :finished="hasFinished" :load-more="loadMore" :finish="finishLoadMore">
              <span v-if="isLoadingMore"><span class="dzs-pull-to-refresh__spinner" aria-hidden="true" /> 加载中…</span>
              <span v-else-if="hasFinished">没有更多了</span>
              <button v-else type="button" :disabled="disabled || active !== undefined" @click="loadMore">{{ loadState === 'error' ? '加载失败，点击重试' : '上拉或点击加载更多' }}</button>
            </slot>
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, onUpdated, ref, shallowRef, watch } from 'vue'
import { cssSize } from '../shared/content'
import type { DzsLoadMoreControls, DzsLoadMoreResult, DzsLoadMoreState, DzsPullToRefreshExpose, DzsPullToRefreshProps, DzsRefreshControls, DzsRefreshState } from './types'
defineOptions({ name: 'DzsPullToRefresh' })
const props = withDefaults(defineProps<DzsPullToRefreshProps>(), { height: '100%', disabled: false, enablePullDownRefresh: true, enableReachBottom: false, onReachBottomDistance: 20, pullDownRefreshHeight: 50, refreshBackgroundColor: 'var(--el-fill-color-light, #f5f7fa)', successDuration: 600, finished: false })
const emit = defineEmits<{
  (event: 'refresh', controls: DzsRefreshControls): void
  (event: 'load-more', controls: DzsLoadMoreControls): void
  (event: 'refresh-success' | 'load-success'): void
  (event: 'error', cause: unknown, action: 'refresh' | 'load-more'): void
}>()
const scrollRef = ref<HTMLElement>()
const contentRef = ref<HTMLElement>()
const refreshState = ref<DzsRefreshState>('idle')
const loadState = ref<DzsLoadMoreState>('idle')
const distance = ref(0)
const dragging = ref(false)
const active = shallowRef<{ kind: 'refresh' | 'load-more'; id: number }>()
const headerHeight = computed(() => {
  const value = Number(props.refreshHeaderHeight ?? props.pullDownRefreshHeight ?? 50)
  return Number.isFinite(value) && value > 0 ? value : 50
})
const safeDistance = computed(() => Number.isFinite(distance.value) ? Math.max(0, distance.value) : 0)
const refreshProgress = computed(() => {
  const current = Number(distance.value)
  const total = Number(props.refreshHeaderHeight ?? props.pullDownRefreshHeight ?? 50)
  return Number.isFinite(current) && Number.isFinite(total) && total > 0 ? Math.min(1, Math.max(0, current / total)) : 0
})
const bottomDistance = computed(() => Math.max(0, props.reachBottomDistance ?? props.onReachBottomDistance))
const isRefreshing = computed(() => refreshState.value === 'refreshing')
const isLoadingMore = computed(() => loadState.value === 'loading')
const hasFinished = computed(() => props.finished || loadState.value === 'finished')
const effectiveLoadState = computed(() => hasFinished.value ? 'finished' : loadState.value)
const refreshText = computed(() => ({ idle: '下拉刷新', pulling: '下拉刷新', ready: '释放刷新', refreshing: '刷新中…', success: '刷新成功', error: '刷新失败' })[refreshState.value])
const headerScope = computed(() => ({ state: refreshState.value, distance: safeDistance.value, progress: refreshProgress.value, text: refreshText.value, refreshing: isRefreshing.value, refresh, finish: finishRefresh }))
defineSlots<{
  default(props: Record<string, never>): unknown
  header(props: Record<string, never>): unknown
  'refresh-header'(props: { state: DzsRefreshState; distance: number; progress: number; text: string; refreshing: boolean; refresh: typeof refresh; finish: typeof finishRefresh }): unknown
  refreshHeader(props: { state: DzsRefreshState; distance: number; progress: number; text: string; refreshing: boolean; refresh: typeof refresh; finish: typeof finishRefresh }): unknown
  'load-more'(props: { state: DzsLoadMoreState; loading: boolean; finished: boolean; loadMore: typeof loadMore; finish: typeof finishLoadMore }): unknown
  loadMore(props: { state: DzsLoadMoreState; loading: boolean; finished: boolean; loadMore: typeof loadMore; finish: typeof finishLoadMore }): unknown
}>()
let sequence = 0
let disposed = false
let feedbackTimer: ReturnType<typeof setTimeout> | undefined
let observer: ResizeObserver | undefined
let bottomLatched = false
let previousContentHeight = 0
let tracking: { kind: 'mouse' | 'touch'; x: number; y: number; identifier?: number } | undefined
let lastTouch = -Infinity
function sameAction(kind: 'refresh' | 'load-more', id: number) { return !disposed && active.value?.kind === kind && active.value.id === id }
function report(cause: unknown, kind: 'refresh' | 'load-more', id: number) {
  if (!sameAction(kind, id)) return
  if (kind === 'refresh') finishRefresh(false); else finishLoadMore({ success: false })
  emit('error', cause, kind)
}
function refresh(): boolean {
  if (disposed || props.disabled || !props.enablePullDownRefresh || active.value) return false
  cancelGesture(); clearTimeout(feedbackTimer)
  const id = ++sequence
  active.value = { kind: 'refresh', id }; refreshState.value = 'refreshing'; distance.value = headerHeight.value; bottomLatched = true
  if (scrollRef.value) scrollRef.value.scrollTop = 0
  const controls: DzsRefreshControls = { finish: success => { if (sameAction('refresh', id)) finishRefresh(success) }, fail: () => { if (sameAction('refresh', id)) { finishRefresh(false); emit('error', undefined, 'refresh') } } }
  try {
    props.refreshFunLoading?.()
    const result = props.onPullDownRefresh?.(controls)
    if (result) void result.then(() => controls.finish(), cause => report(cause, 'refresh', id))
  } catch (cause) { report(cause, 'refresh', id) }
  emit('refresh', controls)
  return true
}
function finishRefresh(success = true) {
  if (disposed || active.value?.kind !== 'refresh' || !isRefreshing.value) return
  const id = active.value.id
  refreshState.value = success ? 'success' : 'error'
  if (success) { loadState.value = 'idle'; emit('refresh-success') }
  clearTimeout(feedbackTimer)
  const settle = () => { if (sameAction('refresh', id)) { active.value = undefined; distance.value = 0; refreshState.value = 'idle' } }
  if (props.successDuration > 0) feedbackTimer = setTimeout(settle, props.successDuration)
  else settle()
}
function loadMore(): boolean {
  if (disposed || props.disabled || !props.enableReachBottom || hasFinished.value || active.value || tracking) return false
  const id = ++sequence
  active.value = { kind: 'load-more', id }; loadState.value = 'loading'; bottomLatched = true
  const height = contentRef.value?.offsetHeight ?? 0
  const controls: DzsLoadMoreControls = { finish: result => { if (sameAction('load-more', id)) finishLoadMore(result) }, fail: () => { if (sameAction('load-more', id)) { finishLoadMore({ success: false }); emit('error', undefined, 'load-more') } } }
  try {
    const result = props.onReachBottom?.(controls)
    if (result) void result.then(value => { if (sameAction('load-more', id)) controls.finish(value && typeof value === 'object' ? value as DzsLoadMoreResult : undefined) }, cause => report(cause, 'load-more', id))
  } catch (cause) { report(cause, 'load-more', id) }
  emit('load-more', controls)
  void nextTick(() => { if (!disposed && (contentRef.value?.offsetHeight ?? 0) > height) bottomLatched = false })
  return true
}
function finishLoadMore(result: boolean | DzsLoadMoreResult = {}) {
  if (disposed || active.value?.kind !== 'load-more') return
  const options = typeof result === 'boolean' ? { finished: result } : result
  loadState.value = options.success === false ? 'error' : options.finished ? 'finished' : 'idle'
  active.value = undefined
  if (options.success !== false) emit('load-success')
}
function checkBottom() {
  const node = scrollRef.value
  if (!node || node.clientHeight <= 0 || disposed) return
  const near = node.scrollHeight - node.clientHeight - Math.max(0, node.scrollTop) <= bottomDistance.value
  if (!near) bottomLatched = false
  if (near && !bottomLatched && props.enableReachBottom && !props.disabled && !hasFinished.value && !active.value && !tracking) loadMore()
}
function onScroll() { if (tracking && !dragging.value && (scrollRef.value?.scrollTop ?? 0) > 0) cancelGesture(); checkBottom() }
function measureContent() {
  const height = contentRef.value?.offsetHeight ?? 0
  if (height !== previousContentHeight) { if (height > previousContentHeight) bottomLatched = false; previousContentHeight = height; checkBottom() }
}
function blockedTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return false
  if (target.closest('input, textarea, select, button, a, [contenteditable="true"], [data-no-pull]')) return true
  let node: Element | null = target
  while (node && node !== scrollRef.value) { if (node.scrollTop > 0 && node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY)) return true; node = node.parentElement }
  return false
}
function start(kind: 'mouse' | 'touch', x: number, y: number, target: EventTarget | null, identifier?: number) {
  if (props.disabled || !props.enablePullDownRefresh || active.value || (scrollRef.value?.scrollTop ?? 0) > 0 || blockedTarget(target)) return
  tracking = { kind, x, y, identifier }
}
function move(x: number, y: number, event: Event) {
  if (!tracking) return
  const dx = Math.abs(x - tracking.x)
  const dy = y - tracking.y
  if (!dragging.value && dx > 6 && dx > Math.abs(dy)) { cancelGesture(); return }
  if (!dragging.value && (dy < 6 || dy <= dx)) return
  if ((scrollRef.value?.scrollTop ?? 0) > 0) { cancelGesture(); return }
  dragging.value = true
  if (event.cancelable) event.preventDefault()
  distance.value = Math.min(headerHeight.value * 1.6, Math.max(0, dy) * 0.5)
  refreshState.value = distance.value >= headerHeight.value ? 'ready' : 'pulling'
}
function unbindMouse() { document.removeEventListener('mousemove', mouseMove); document.removeEventListener('mouseup', endGesture); window.removeEventListener('blur', cancelGesture) }
function cancelGesture() { tracking = undefined; dragging.value = false; unbindMouse(); if (!active.value) { distance.value = 0; refreshState.value = 'idle' } }
function endGesture() { if (!tracking) return; const ready = refreshState.value === 'ready'; cancelGesture(); if (ready) refresh() }
function mouseStart(event: MouseEvent) {
  if (event.button !== 0 || Date.now() - lastTouch < 800) return
  start('mouse', event.clientX, event.clientY, event.target)
  if (tracking?.kind === 'mouse') { document.addEventListener('mousemove', mouseMove, { passive: false }); document.addEventListener('mouseup', endGesture); window.addEventListener('blur', cancelGesture) }
}
function mouseMove(event: MouseEvent) { if (tracking?.kind !== 'mouse') return; if (!(event.buttons & 1)) { cancelGesture(); return } move(event.clientX, event.clientY, event) }
function touchStart(event: TouchEvent) { lastTouch = Date.now(); if (event.touches.length !== 1) { cancelGesture(); return } const point = event.touches[0]; start('touch', point.clientX, point.clientY, event.target, point.identifier) }
function touchMove(event: TouchEvent) { if (tracking?.kind !== 'touch') return; if (event.touches.length !== 1) { cancelGesture(); return } const point = Array.from(event.touches).find(point => point.identifier === tracking?.identifier); if (point) move(point.clientX, point.clientY, event) }
function touchEnd(event: TouchEvent) { if (tracking?.kind === 'touch' && Array.from(event.changedTouches).some(point => point.identifier === tracking?.identifier)) endGesture() }
function reset() { cancelGesture(); clearTimeout(feedbackTimer); sequence++; active.value = undefined; refreshState.value = 'idle'; loadState.value = 'idle'; distance.value = 0; bottomLatched = false }
watch([() => props.disabled, () => props.enablePullDownRefresh], () => { if (props.disabled || !props.enablePullDownRefresh) cancelGesture() })
watch([() => props.enableReachBottom, bottomDistance, () => props.finished], () => { bottomLatched = false; void nextTick(checkBottom) })
onMounted(() => {
  if (typeof ResizeObserver !== 'undefined') { observer = new ResizeObserver(measureContent); if (contentRef.value) observer.observe(contentRef.value); if (scrollRef.value) observer.observe(scrollRef.value) }
  window.addEventListener('resize', checkBottom)
  void nextTick(() => { measureContent(); checkBottom() })
})
onUpdated(measureContent)
onBeforeUnmount(() => { disposed = true; cancelGesture(); clearTimeout(feedbackTimer); observer?.disconnect(); window.removeEventListener('resize', checkBottom); active.value = undefined })
defineExpose<DzsPullToRefreshExpose>({ scrollRef, refreshState, loadState, distance, dragging, isRefreshing, isLoadingMore, refresh, loadMore, finishRefresh, finishLoadMore, stopPullDownRefresh: finishRefresh, stopLoadMore: finishLoadMore, checkBottom, reset })
</script>
