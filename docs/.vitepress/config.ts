import { defineConfig, postcssIsolateStyles } from 'vitepress'
import Components from 'unplugin-vue-components/vite'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { hashRouter } from './hash-router'
import { components } from '../../scripts/components'
import { directiveGroups, tools } from './catalog'
import { buildDate } from '../../scripts/build-paths'
import { resolve } from 'node:path'

// build:doc creates a root-domain build and a separate GitHub Pages subpath build.
const base = process.env.DZS_DOCS_BASE || '/'
const overview = { text: '功能总览', link: '/components/overview' }
const componentLinks = components.map(({ text, link }) => ({ text, link }))
const componentNavLinks = [...componentLinks, { text: '组合展示', link: '/combinations/backend-four' }]

export default defineConfig({
  lang: 'zh-CN',
  title: 'dzs-ui',
  description: '基于 Vue 3 的业务组件与工具函数',
  base,
  head: [['link', { rel: 'icon', href: base + 'logo.svg' }]],
  router: { prefetchLinks: false },
  outDir: process.env.DZS_DOCS_OUT_DIR || `../dist/${buildDate}/docs`,
  cleanUrls: false,
  buildConcurrency: 1,
  lastUpdated: false,
  vite: {
    plugins: [vueJsx(), ...(process.env.DZS_DOCS_HASH === 'true' ? [hashRouter({ portable: process.env.DZS_DOCS_PORTABLE === 'true' })] : []), Components({
      dts: false,
      resolvers: [ElementPlusResolver({ importStyle: 'css' }), name => {
        if (!name.startsWith('Dzs')) return
        const component = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
        return { name, from: resolve('src/components', component, 'index.ts').replace(/\\/g, '/') }
      }],
    })],
    ssr: { noExternal: ['element-plus', '@element-plus/icons-vue'] },
    css: {
      // vp-raw 示例使用组件自身样式，避免正文 table 的 margin 撑开表头和表体。
      postcss: { plugins: [postcssIsolateStyles({ includeFiles: [/vp-doc\.css$/] })] },
      preprocessorOptions: { scss: { api: 'modern-compiler' } },
    },
    // VitePress loads page modules with @vite-ignore, so route CSS must stay in the shared stylesheet.
    build: { chunkSizeWarningLimit: 800, modulePreload: false, cssCodeSplit: false, assetsInlineLimit: 4096 },
    server: { port: 5174 },
  },
  themeConfig: {
    logo: { src: '/logo.svg', alt: 'dzs-ui' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/zsduan/zsduan-summary', ariaLabel: '组件开源地址' }],
    nav: [
      { text: '快速开始', link: '/guide/installation' },
      { text: '组件', items: componentNavLinks },
      { text: '主题', link: '/guide/theme' },
      { text: 'Vue 指令', link: '/directives/' },
      { text: '工具函数', link: '/tools/' },
      { text: '更新日志', link: '/guide/changelog' },
      { text: 'npm', link: 'https://www.npmjs.com/package/dzs-ui' },
      { text: '关于我', items: [
        { text: '我的开源项目', link: 'https://gitee.com/zsduan/' },
        { text: '组件开源地址', link: 'https://github.com/zsduan/zsduan-summary' },
        { text: '我的博客', link: 'https://anran233.com' },
      ] },
    ],
    sidebar: [
      { text: overview.text, items: [overview] },
      { text: '开始使用', items: [{ text: '安装与引入', link: '/guide/installation' }, { text: '主题与色彩', link: '/guide/theme' }, { text: '本地开发', link: '/guide/development' }, { text: '构建与部署', link: '/guide/deployment' }, { text: '更新日志', link: '/guide/changelog' }] },
      { text: '组件', items: componentLinks },
      { text: '组合展示', items: [{ text: '后台四件套', link: '/combinations/backend-four' }] },
      { text: 'Vue 指令', items: [
        { text: '指令总览', link: '/directives/' },
        ...directiveGroups.map(({ text, pages }) => ({
          text, collapsed: true, items: pages.map(({ text, link }) => ({ text, link })),
        })),
      ] },
      { text: '工具函数', items: [
        { text: '整体导入', link: '/tools/' },
        ...tools.map(({ text, link }) => ({ text, link })),
      ] },
    ],
    search: { provider: 'local' },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一页', next: '下一页' },
  },
})
