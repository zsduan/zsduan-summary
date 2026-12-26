import type { Plugin } from 'vite'

/**
 * VitePress 1.6 没有原生 hash history 配置。在路由边界映射 URL，
 * 内部仍使用真实页面路径加载模块，浏览器只访问 base/#/page.html。
 * 不修改依赖文件；升级 VitePress 后若入口变化，构建会明确失败。
 */
export function hashRouter(options: { portable?: boolean } = {}): Plugin {
  return {
    name: 'dzs-vitepress-hash-router',
    enforce: 'pre',
    transform: (source, id) => transformHashModule(source, id, options.portable),
  }
}

export function transformHashModule(source: string, id: string, portable = false): string | undefined {
  const file = id.replace(/\\/g, '/').split('?')[0]
  if (file.endsWith('/vitepress/dist/client/app/router.js')) {
    if (!source.includes('export function createRouter(') || !source.includes('function normalizeHref(')) {
      throw new Error('VitePress 路由入口已变化，请更新 hash-router.ts 适配器')
    }
    const helpers = portable ? `
// 只在 URL 解析时使用虚拟根目录，文件与任意部署子目录共用同一套路由。
function dzsReadLocation() {
  const origin = location.origin === 'null' ? 'https://dzs-docs.local' : location.origin;
  const path = location.pathname.endsWith('/') ? location.pathname : location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1);
  return origin + path + (location.hash.startsWith('#/') ? location.hash.slice(2) : '');
}
function dzsHashUrl(href) {
  if (href == null) return href;
  const current = new URL(dzsReadLocation());
  const url = new URL(href, current);
  if (url.origin !== current.origin) return href;
  return '#/' + url.pathname.slice(1).replace(/^index\\.html$/, '') + url.search + url.hash;
}
function dzsPushState(state, title, href) { history.pushState(state, title, dzsHashUrl(href)); }
function dzsReplaceState(state, title, href) { history.replaceState(state, title, dzsHashUrl(href)); }
` : `
function dzsReadLocation() {
  if (!location.hash.startsWith('#/')) return location.href;
  const base = siteDataRef.value.base;
  return location.origin + base + location.hash.slice(2);
}
function dzsHashUrl(href) {
  if (href == null) return href;
  const url = new URL(href, dzsReadLocation());
  const base = siteDataRef.value.base;
  if (url.origin !== location.origin || !url.pathname.startsWith(base)) return href;
  return base + '#/' + url.pathname.slice(base.length).replace(/^index\\.html$/, '') + url.search + url.hash;
}
function dzsPushState(state, title, href) { history.pushState(state, title, dzsHashUrl(href)); }
function dzsReplaceState(state, title, href) { history.replaceState(state, title, dzsHashUrl(href)); }
`
    let code = source.replaceAll('location.href', 'dzsReadLocation()')
      .replaceAll('history.pushState(', 'dzsPushState(')
      .replaceAll('history.replaceState(', 'dzsReplaceState(')
      .replace('new URL(linkHref, link.baseURI)', portable
        ? 'new URL(linkHref.startsWith("#/") ? linkHref.slice(1) : linkHref, dzsReadLocation())'
        : 'new URL(linkHref, dzsReadLocation())')
    if (portable) code = code.replace('function normalizeHref(href) {', 'function normalizeHref(href) { if (href.startsWith("#/")) href = href.slice(1);')
    code = code.replace("e.preventDefault();\n        });\n    }", `e.preventDefault();
            const next = new URL(dzsReadLocation());
            if (next.pathname !== route.path) go(next.href);
        });
    }`)
    // 先保留原始路径再规范化，保证直接打开静态 HTML 也进入 hash 模式。
    return code + helpers + `\nif (inBrowser && !location.hash.startsWith('#/')) dzsReplaceState(history.state, '', ${portable ? 'dzsReadLocation()' : 'location.href'});\n`
  }
  if (file.endsWith('/vitepress/dist/client/app/index.js')) {
    // hash 深链接的 HTML 是首页，首次渲染必须使用客户端挂载和完整页面模块。
    return source.replace('return import.meta.env.PROD\n', 'return import.meta.env.PROD && !inBrowser\n')
      .replace('let isInitialPageLoad = inBrowser;', 'let isInitialPageLoad = false;')
  }
}
