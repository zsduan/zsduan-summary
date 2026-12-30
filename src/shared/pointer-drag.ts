/** 拖动过程中即使指针离开元素也能继续跟踪，取消或窗口失焦时统一清理。 */
export function trackPointerDrag(
  { pointerId, clientX, clientY }: PointerEvent,
  onMove: (dx: number, dy: number) => void,
) {
  function move(event: PointerEvent) {
    if (event.pointerId === pointerId) onMove(event.clientX - clientX, event.clientY - clientY)
  }
  function end(event: PointerEvent) {
    if (event.pointerId === pointerId) stop()
  }
  function stop() {
    document.removeEventListener('pointermove', move)
    document.removeEventListener('pointerup', end)
    document.removeEventListener('pointercancel', end)
    window.removeEventListener('blur', stop)
  }
  document.addEventListener('pointermove', move)
  document.addEventListener('pointerup', end)
  document.addEventListener('pointercancel', end)
  window.addEventListener('blur', stop)
  return stop
}
