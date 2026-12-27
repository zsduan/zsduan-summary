import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { Window } from 'happy-dom'
import { flushPromises } from '@vue/test-utils'
import { transformHashModule } from '../docs/.vitepress/hash-router'

const require = createRequire(import.meta.url)
const appDir = resolve(require.resolve('vitepress'), '../../client/app')
const source = await readFile(resolve(appDir, 'router.js'), 'utf8')
const transformed = transformHashModule(source, `${appDir}/router.js`)!

interface TestRouter {
  route: { path: string }
  go(href?: string): Promise<void>
}
function setup(url: string, base: string, portable = false) {
  const win = new Window({ url })
  const loaded: string[] = []
  const moduleSource = portable ? transformHashModule(source, `${appDir}/router.js`, true)! : transformed
  const code = moduleSource.replace(/^import .*;\r?\n/gm, '').replaceAll('export ', '')
    .replaceAll('import.meta.env.PROD', 'true').replaceAll('import.meta.hot', 'false')
  const factory = new Function('context', `const { inject, markRaw, nextTick, reactive, readonly, notFoundPageData, treatAsHtml, siteDataRef, getScrollOffset, inBrowser, withBase, window, location, history, document, Element, SVGAElement, URL, HashChangeEvent, requestAnimationFrame } = context;\n${code}\nreturn { createRouter };`) as (context: Record<string, unknown>) => { createRouter(load: (path: string) => Promise<unknown>): TestRouter }
  const module = factory({
    inject: () => null, markRaw: (value: unknown) => value, reactive: (value: unknown) => value, readonly: (value: unknown) => value,
    nextTick: (callback: () => void) => Promise.resolve().then(callback),
    notFoundPageData: {}, treatAsHtml: (path: string) => /\.html$|\/$/.test(path),
    siteDataRef: { value: { base, cleanUrls: false } }, getScrollOffset: () => 0,
    inBrowser: true, withBase: (path: string) => base + path,
    window: win, location: win.location, history: win.history, document: win.document,
    Element: win.Element, SVGAElement: win.SVGElement, URL: win.URL, HashChangeEvent: win.HashChangeEvent,
    requestAnimationFrame: (callback: () => void) => callback(),
  })
  const router = module.createRouter(async path => {
    loaded.push(path)
    return { default: { name: 'TestPage' }, __pageData: { relativePath: path.slice(base.length).replace(/\.html$/, '.md') || 'index.md' } }
  })
  return { win, router, loaded }
}

describe('VitePress hash 路由适配', () => {
  it.each(['file:///E:/offline/index.html', 'https://example.github.io/any/nested/index.html'])('单文件文档在 %s 下保留物理地址并切换页面', async url => {
    const { win, router, loaded } = setup(url, '/', true)
    const physicalPath = win.location.pathname
    await router.go()
    await router.go('/components/dzs-markdown.html#props')
    await flushPromises()
    expect(loaded).toEqual(['/', '/components/dzs-markdown.html'])
    expect(win.location.pathname).toBe(physicalPath)
    expect(win.location.hash).toBe('#/components/dzs-markdown.html#props')
    const link = win.document.createElement('a')
    link.setAttribute('href', '#/components/dzs-button.html')
    win.document.body.append(link)
    link.dispatchEvent(new win.MouseEvent('click', { bubbles: true, cancelable: true }))
    await flushPromises()
    expect(router.route.path).toBe('/components/dzs-button.html')
    expect(win.location.pathname).toBe(physicalPath)
  })
  it('对实际依赖源码生效，客户端禁用 SSR hydration 和 lean 初始模块', async () => {
    expect(transformed).toContain('const next = new URL(dzsReadLocation());')
    const entry = transformHashModule(await readFile(resolve(appDir, 'index.js'), 'utf8'), `${appDir}/index.js`)!
    expect(entry).toContain('return import.meta.env.PROD && !inBrowser')
    expect(entry).toContain('let isInitialPageLoad = false;')
  })
  it('根目录 hash 深链接刷新，加载正确页面模块', async () => {
    const { win, router, loaded } = setup('http://localhost/#/components/dzs-button.html', '/')
    await router.go()
    await flushPromises()
    expect(loaded).toEqual(['/components/dzs-button.html'])
    expect(router.route.path).toBe('/components/dzs-button.html')
    expect(win.location.pathname).toBe('/')
    expect(win.location.hash).toBe('#/components/dzs-button.html')
  })
  it('GitHub Pages 子路径、页面导航、页内锚点、返回事件和手动 hash 变化', async () => {
    const { win, router, loaded } = setup('https://example.github.io/dzs-ui/#/guide/theme.html', '/dzs-ui/')
    await router.go()
    await router.go('/dzs-ui/components/dzs-button.html#props')
    await flushPromises()
    expect(win.location.pathname).toBe('/dzs-ui/')
    expect(win.location.hash).toBe('#/components/dzs-button.html#props')
    const link = win.document.createElement('a')
    link.setAttribute('href', '#slots')
    win.document.body.append(link)
    link.dispatchEvent(new win.MouseEvent('click', { bubbles: true, cancelable: true }))
    await flushPromises()
    expect(win.location.hash).toBe('#/components/dzs-button.html#slots')
    win.history.replaceState({}, '', '/dzs-ui/#/guide/theme.html')
    const backEvent = new win.PopStateEvent('popstate')
    Object.defineProperty(backEvent, 'state', { value: {} })
    win.dispatchEvent(backEvent)
    await flushPromises()
    expect(router.route.path).toBe('/dzs-ui/guide/theme.html')
    win.location.hash = '#/tools/'
    win.dispatchEvent(new win.HashChangeEvent('hashchange'))
    await flushPromises()
    expect(router.route.path).toBe('/dzs-ui/tools/')
    expect(loaded).toContain('/dzs-ui/tools/')
  })
  it.each(['', 'index.html', '#/'])('实际部署的 Pages 首页只包含一次 base %s', async suffix => {
    const base = '/zsduan-summary/'
    const { win, router, loaded } = setup('https://zsduan.github.io' + base + suffix, base)
    await router.go()
    await flushPromises()
    expect(loaded).toEqual([base])
    expect(win.location.pathname).toBe(base)
    expect(win.location.hash).toBe('#/')
  })
  it('从实际 Pages 首页点击带参数和锚点的组件链接，刷新后仍加载同一模块', async () => {
    const base = '/zsduan-summary/'
    const origin = 'https://zsduan.github.io'
    const { win, router } = setup(origin + base, base)
    await router.go()
    const link = win.document.createElement('a')
    link.setAttribute('href', base + 'components/dzs-form.html?demo=1#props')
    win.document.body.append(link)
    link.dispatchEvent(new win.MouseEvent('click', { bubbles: true, cancelable: true }))
    await flushPromises()
    expect(win.location.href).toBe(origin + base + '#/components/dzs-form.html?demo=1#props')
    const refreshed = setup(win.location.href, base)
    await refreshed.router.go()
    await flushPromises()
    expect(refreshed.loaded).toEqual([base + 'components/dzs-form.html'])
    expect(refreshed.win.location.href).toBe(win.location.href)
  })
  it('直接打开静态 HTML 会规范化到 hash 地址', async () => {
    const { win, router } = setup('http://localhost/dzs-ui/guide/theme.html', '/dzs-ui/')
    await router.go()
    expect(win.location.pathname).toBe('/dzs-ui/')
    expect(win.location.hash).toBe('#/guide/theme.html')
  })
})
