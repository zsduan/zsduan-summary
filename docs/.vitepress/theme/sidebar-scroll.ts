/** Only scroll the sidebar, so restoring the active menu never moves the article. */
export function scrollActiveSidebar(sidebar: HTMLElement) {
  const active = sidebar.querySelector<HTMLElement>('.VPSidebarItem.is-active > .item > a.link')
  if (!active || sidebar.clientHeight === 0) return
  const container = sidebar.getBoundingClientRect()
  const item = active.getBoundingClientRect()
  if (item.height === 0) return
  // The desktop sidebar has a sticky curtain under the navigation bar.
  const topInset = Math.max(16, Number.parseFloat(getComputedStyle(sidebar).paddingTop) || 0)
  const visibleTop = container.top + topInset
  const visibleBottom = container.bottom - 16
  if (item.top >= visibleTop && item.bottom <= visibleBottom) return
  const center = (visibleTop + visibleBottom) / 2
  sidebar.scrollTop += (item.top + item.bottom) / 2 - center
}
