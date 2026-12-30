import { components } from '../../scripts/components'

export const tools = [
  { slug: 'debounce', api: 'debounce', title: '防抖', category: '基础' },
  { slug: 'throttle', api: 'throttle', title: '节流', category: '基础' },
  { slug: 'deep-clone', api: 'deepClone', title: '深拷贝', category: '基础' },
  {
    slug: 'color',
    api: 'setTheme',
    title: '颜色工具',
    category: '基础',
    text: 'color 颜色工具',
    keywords: '主题 色阶 混色 generateTheme mix hexToRgb rgbToHex',
  },
  { slug: 'binary-tree', api: 'BinarySearchTree', title: '二叉树', category: '数据处理', keywords: '二叉搜索树' },
  { slug: 'format-html-images', api: 'formatHtmlImages', title: '图片处理', category: '数据处理' },
  { slug: 'watermark', api: 'watermark', title: '页面水印', category: '日期与浏览器', keywords: 'clearWatermark' },
  {
    slug: 'user-agent',
    api: 'getUserAgent',
    title: '环境识别',
    category: '日期与浏览器',
    text: '浏览器与 App 环境识别',
    keywords: 'UA phoneAppNavigator',
  },
  { slug: 'notification', api: 'sendNotification', title: '浏览器通知', category: '日期与浏览器' },
  { slug: 'guid', api: 'guid', title: '唯一标识符', category: '数据处理', text: 'guid UUID' },
  {
    slug: 'excel',
    api: 'readExcel',
    title: 'Excel 读写',
    category: '文件与加密',
    text: 'Excel 读写',
    keywords: '导出 exportExcel exportCsv exportXls exportXlsx',
  },
  {
    slug: 'signalr',
    api: 'connectSignalR',
    title: '实时连接',
    category: '网络',
    text: 'SignalR 连接',
    keywords: 'stopSignalR',
  },
  { slug: 'file-slice', api: 'fileSliceMerge', title: '文件分片', category: '文件与加密', keywords: '切片 合并' },
  {
    slug: 'crypto',
    api: 'ACEencrypt',
    title: '加密与解密',
    category: '文件与加密',
    text: '加密、解密与 MD5',
    keywords: 'ACEdecrypt 摘要',
  },
  { slug: 'copy', api: 'copy', title: '剪贴板', category: '文件与加密', keywords: '复制' },
  {
    slug: 'animate-number',
    api: 'animateNumber',
    title: '数字动画',
    category: '日期与浏览器',
    keywords: '数字滚动',
  },
  { slug: 'group-sort', api: 'groupSort', title: '分组与排序', category: '数据处理' },
  { slug: 'search', api: 'search', title: '数组与树形搜索', category: '数据处理', keywords: '模糊搜索' },
  {
    slug: 'format-time',
    api: 'formatTime',
    title: '日期时间处理',
    category: '日期与浏览器',
    text: '日期时间处理',
    keywords: '格式化 asyncFormatTime chainFormatTime setTime',
  },
  {
    slug: 'calendar',
    api: 'getCalendar',
    title: '农历与公历换算',
    category: '日期与浏览器',
    text: '农历与公历换算',
    keywords: '日历 getSolarByLunar traditionalFestivals solarFestivals',
  },
  {
    slug: 'request',
    api: 'request',
    title: '请求相关工具',
    category: '网络',
    text: '请求相关工具',
    keywords:
      'HTTP fetchRequest RequestError createRequestUrl WebSocket createSocket SocketClient SSE createSse SseClient',
  },
].map((tool) => ({
  ...tool,
  text: tool.text ?? `${tool.api} ${tool.title}`,
  link: '/tools/' + tool.slug,
}))

function directivePage(api: string, title: string) {
  return { text: title, link: '/directives/' + api.replace(/^v-(dzs-)?/, ''), items: [{ api, title }] }
}

export const directiveGroups = [
  {
    text: '表单输入',
    pages: [
      directivePage('v-dzs-focus', '自动聚焦'),
      directivePage('v-phone-format', '手机号格式化'),
    ],
  },
  {
    text: '事件处理',
    pages: [
      {
        text: '防抖与节流',
        link: '/directives/debounce-throttle',
        items: [
          { api: 'v-dzs-debounce', title: '输入防抖' },
          { api: 'v-dzs-throttle', title: '点击节流' },
        ],
      },
      directivePage('v-prevent-re-click', '防重复点击'),
      directivePage('v-longpress', '长按'),
    ],
  },
  {
    text: '元素交互',
    pages: [
      directivePage('v-dzs-draggable', '元素拖拽'),
      directivePage('v-dzs-resize', '元素尺寸变化'),
      directivePage('v-dzs-auto-expand', '自动展开'),
    ],
  },
  {
    text: '内容展示',
    pages: [
      directivePage('v-dzs-watermark', '单行文本水印'),
      directivePage('v-highlight', '关键词高亮'),
      directivePage('v-version', '版本控制'),
    ],
  },
]

const directives = directiveGroups.flatMap(({ text: category, pages }) =>
  pages.flatMap(({ link, items }) =>
    items.map(({ api, title }) => ({ api, title, category, link, slug: api.replace(/^v-(dzs-)?/, '') })),
  ),
)

interface Entry {
  slug: string
  api: string
  title: string
  link: string
  text?: string
  category?: string
  keywords?: string
}

export const groups: { name: string; entries: Entry[] }[] = [
  { name: '组件', entries: components },
  { name: '工具类', entries: tools },
  { name: '指令', entries: directives },
]
