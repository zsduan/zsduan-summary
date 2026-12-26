import { defineConfig, postcssIsolateStyles } from 'vitepress'
import Components from 'unplugin-vue-components/vite'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { hashRouter } from './hash-router'
import { buildDate } from '../../scripts/build-paths'
import { resolve } from 'node:path'

export default defineConfig({
  lang: 'zh-CN',
  title: 'dzs-ui',
  description: '基于 Vue 3 的业务组件与工具函数',
  // build:doc creates a root-domain build and a separate GitHub Pages subpath build.
  base: process.env.DZS_DOCS_BASE || '/',
  router: { prefetchLinks: false },
  outDir: process.env.DZS_DOCS_OUT_DIR || `../dist/${buildDate}/docs`,
  cleanUrls: false,
  buildConcurrency: 1,
  lastUpdated: false,
  vite: {
    plugins: [vueJsx(), ...(process.env.DZS_DOCS_HASH === 'true' ? [hashRouter({ portable: true })] : []), Components({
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
      { text: '组件', items: [
        { text: 'Button 按钮', link: '/components/dzs-button' },
        { text: 'Markdown 编辑器', link: '/components/dzs-markdown' },
        { text: 'Editor 富文本', link: '/components/dzs-editor' },
        { text: 'UploadImg 图片上传', link: '/components/dzs-upload-img' },
        { text: 'UploadFile 文件上传', link: '/components/dzs-upload-file' },
        { text: 'HeaderButton 顶部操作栏', link: '/components/dzs-header-button' },
        { text: 'Dialog 弹窗', link: '/components/dzs-dialog' },
        { text: 'Form 动态表单', link: '/components/dzs-form' },
        { text: 'Table 表格', link: '/components/dzs-table' },
        { text: 'ArticleItem 文章卡片', link: '/components/dzs-article-item' },
        { text: 'Backtop 返回顶部', link: '/components/dzs-backtop' },
        { text: 'IdentifyingCode 图形验证码', link: '/components/dzs-identifying-code-canvans' },
        { text: 'IpInput IP 地址输入', link: '/components/dzs-ip-input' },
        { text: 'NoticeBar 通知栏', link: '/components/dzs-notice-bar' },
        { text: 'PullToRefresh 下拉刷新', link: '/components/dzs-pull-to-refresh' },
        { text: 'LicensePlateKeyboard 车牌键盘', link: '/components/dzs-license-plate-keyboard' },
        { text: 'QrCode 二维码', link: '/components/dzs-qr-code' },
        { text: 'SlideVerification 滑动验证', link: '/components/dzs-slide-verification' },
      ] },
      { text: '主题', link: '/guide/theme' },
      { text: '组合展示', items: [{ text: '后台四件套', link: '/combinations/backend-four' }] },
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
      { text: '开始使用', items: [{ text: '安装与引入', link: '/guide/installation' }, { text: '主题与色彩', link: '/guide/theme' }, { text: '本地开发', link: '/guide/development' }, { text: '构建与部署', link: '/guide/deployment' }, { text: '更新日志', link: '/guide/changelog' }] },
      { text: '组件', items: [
        { text: 'Button 按钮', link: '/components/dzs-button' },
        { text: 'Markdown 编辑器', link: '/components/dzs-markdown' },
        { text: 'Editor 富文本', link: '/components/dzs-editor' },
        { text: 'UploadImg 图片上传', link: '/components/dzs-upload-img' },
        { text: 'UploadFile 文件上传', link: '/components/dzs-upload-file' },
        { text: 'HeaderButton 顶部操作栏', link: '/components/dzs-header-button' },
        { text: 'Dialog 弹窗', link: '/components/dzs-dialog' },
        { text: 'Form 动态表单', link: '/components/dzs-form' },
        { text: 'Table 表格', link: '/components/dzs-table' },
        { text: 'ArticleItem 文章卡片', link: '/components/dzs-article-item' },
        { text: 'Backtop 返回顶部', link: '/components/dzs-backtop' },
        { text: 'IdentifyingCode 图形验证码', link: '/components/dzs-identifying-code-canvans' },
        { text: 'IpInput IP 地址输入', link: '/components/dzs-ip-input' },
        { text: 'NoticeBar 通知栏', link: '/components/dzs-notice-bar' },
        { text: 'PullToRefresh 下拉刷新', link: '/components/dzs-pull-to-refresh' },
        { text: 'LicensePlateKeyboard 车牌键盘', link: '/components/dzs-license-plate-keyboard' },
        { text: 'QrCode 二维码', link: '/components/dzs-qr-code' },
        { text: 'SlideVerification 滑动验证', link: '/components/dzs-slide-verification' },
      ] },
      { text: '组合展示', items: [{ text: '后台四件套', link: '/combinations/backend-four' }] },
      { text: 'Vue 指令', items: [
        { text: '指令总览', link: '/directives/' },
        { text: '防抖与节流', link: '/directives/debounce-throttle' },
        { text: '展开', link: '/directives/auto-expand' },
        { text: '版本控制', link: '/directives/version' },
        { text: '长按', link: '/directives/longpress' },
      ] },
      { text: '工具函数', items: [
        { text: '整体导入', link: '/tools/' },
        { text: 'debounce 防抖', link: '/tools/debounce' },
        { text: 'throttle 节流', link: '/tools/throttle' },
        { text: 'deepClone 深拷贝', link: '/tools/deep-clone' },
        { text: 'color 颜色工具', link: '/tools/color' },
        { text: 'BinarySearchTree 二叉树', link: '/tools/binary-tree' },
        { text: 'formatHtmlImages 图片处理', link: '/tools/format-html-images' },
        { text: 'watermark 页面水印', link: '/tools/watermark' },
        { text: '浏览器与 App 环境识别', link: '/tools/user-agent' },
        { text: 'sendNotification 浏览器通知', link: '/tools/notification' },
        { text: 'guid UUID', link: '/tools/guid' },
        { text: 'Excel 读写', link: '/tools/excel' },
        { text: 'SignalR 连接', link: '/tools/signalr' },
        { text: 'fileSliceMerge 文件分片', link: '/tools/file-slice' },
        { text: '加密、解密与 MD5', link: '/tools/crypto' },
        { text: 'copy 剪贴板', link: '/tools/copy' },
        { text: 'animateNumber 数字动画', link: '/tools/animate-number' },
        { text: 'groupSort 分组与排序', link: '/tools/group-sort' },
        { text: 'search 数组与树形搜索', link: '/tools/search' },
        { text: '日期时间处理', link: '/tools/format-time' },
        { text: '农历与公历换算', link: '/tools/calendar' },
        { text: '请求相关工具', link: '/tools/request' },
      ] },
    ],
    search: { provider: 'local' },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一页', next: '下一页' },
  },
})
