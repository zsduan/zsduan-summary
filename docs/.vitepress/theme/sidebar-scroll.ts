/** Only scroll the sidebar, so restoring the active menu never moves the article. */
export function scrollActiveSidebar(sidebar: HTMLElement) {
  const active = sidebar.querySelector<HTMLElement>('.VPSidebarItem.is-active > .item > a.link')
  if (!active || sidebar.clientHeight === 0) return
  const container = sidebar.getBoundingClientRect()
  const item = active.getBoundingClientRect()
  if (item.height === 0) return
  // Keep the active link below the sticky group title and desktop navigation.
  const curtain = sidebar.querySelector<HTMLElement>('.curtain')
  const heading = active.closest('.VPSidebarItem.level-0')?.querySelector<HTMLElement>('.level-0 > .item')
  const visibleTop = container.top + Math.max(16, (curtain?.offsetHeight ?? 0) + (heading?.offsetHeight ?? 0))
  const visibleBottom = container.bottom - 16
  if (item.top >= visibleTop && item.bottom <= visibleBottom) return
  const center = (visibleTop + visibleBottom) / 2
  sidebar.scrollTop += (item.top + item.bottom) / 2 - center
}
