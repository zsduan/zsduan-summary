import { describe, expect, it } from 'vitest'
import { scrollActiveSidebar } from '../docs/.vitepress/theme/sidebar-scroll'

function sidebarWithActive(top: number) {
  const sidebar = document.createElement('aside')
  sidebar.innerHTML = `
    <div class="curtain"></div>
    <section class="VPSidebarItem level-0">
      <div class="item">组件</div>
      <div class="items">
        <div class="VPSidebarItem level-1 is-active"><div class="item"><a class="link">当前菜单</a></div></div>
      </div>
    </section>`
  Object.defineProperty(sidebar, 'clientHeight', { value: 600 })
  sidebar.getBoundingClientRect = () => ({ top: 0, bottom: 600 } as DOMRect)
  sidebar.querySelector('a')!.getBoundingClientRect = () => ({ top, bottom: top + 32, height: 32 } as DOMRect)
  return sidebar
}

describe('文档侧边栏活动项定位', () => {
  it('刷新后将可视区下方的菜单滚动至可见位置', () => {
    const sidebar = sidebarWithActive(1100)
    scrollActiveSidebar(sidebar)
    const newTop = 1100 - sidebar.scrollTop
    expect(newTop).toBeGreaterThan(16)
    expect(newTop + 32).toBeLessThan(600)
    expect(window.scrollY).toBe(0)
  })
  it('菜单已经可见时不改变侧边栏滚动位置', () => {
    const sidebar = sidebarWithActive(200)
    sidebar.scrollTop = 100
    scrollActiveSidebar(sidebar)
    expect(sidebar.scrollTop).toBe(100)
  })
  it('当前菜单被吸顶分组标题遮挡时滚回可见区域', () => {
    const sidebar = sidebarWithActive(72)
    Object.defineProperty(sidebar.querySelector('.curtain'), 'offsetHeight', { value: 64 })
    Object.defineProperty(sidebar.querySelector('.level-0 > .item'), 'offsetHeight', { value: 32 })
    sidebar.scrollTop = 400
    scrollActiveSidebar(sidebar)
    const newTop = 72 + 400 - sidebar.scrollTop
    expect(newTop).toBeGreaterThanOrEqual(96)
    expect(newTop + 32).toBeLessThan(600)
  })
  it('向上切换页面时能将上方菜单滚回可视区', () => {
    const sidebar = sidebarWithActive(-200)
    sidebar.scrollTop = 800
    scrollActiveSidebar(sidebar)
    const newTop = -200 + 800 - sidebar.scrollTop
    expect(newTop).toBeGreaterThan(16)
    expect(newTop + 32).toBeLessThan(600)
  })
})
