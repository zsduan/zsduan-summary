<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { debounce, throttle, deepClone, generateTheme, setTheme } from '../src/tools'
import type { DzsButtonType, DzsButtonSize } from '../src/components/dzs-button'
import MarkdownDemo from '../docs/demos/markdown-demo.vue'
import EditorDemo from '../docs/demos/editor-demo.vue'
import UploadImgDemo from '../docs/demos/upload-img-demo.vue'
import UploadFileDemo from '../docs/demos/upload-file-demo.vue'
import HeaderButtonDemo from '../docs/demos/header-button-demo.vue'
import DialogDemo from '../docs/demos/dialog-demo.vue'
import FormDemo from '../docs/demos/form-demo.vue'
import FormAdvancedDemo from '../docs/demos/form-advanced-demo.vue'
import TableDemo from '../docs/demos/table-demo.vue'
import TableJsxDemo from '../docs/demos/table-jsx-demo.vue'
import ArticleItemDemo from '../docs/demos/article-item-demo.vue'
import BacktopDemo from '../docs/demos/backtop-demo.vue'
import IdentifyingCodeDemo from '../docs/demos/identifying-code-demo.vue'
import IpInputDemo from '../docs/demos/ip-input-demo.vue'
import PullToRefreshDemo from '../docs/demos/pull-to-refresh-demo.vue'
import NoticeBarDemo from '../docs/demos/notice-bar-demo.vue'
import LicensePlateDemo from '../docs/demos/license-plate-demo.vue'
import QrCodeDemo from '../docs/demos/qr-code-demo.vue'
import SlideVerificationDemo from '../docs/demos/slide-verification-demo.vue'
import ToolCatalogDemo from '../docs/demos/tool-catalog-demo.vue'

const toolEntries = [
  ['tool-debounce', 'debounce 防抖'], ['tool-throttle', 'throttle 节流'], ['tool-deep-clone', 'deepClone 深拷贝'], ['tool-color', 'color 颜色主题'],
  ['tool-binary-tree', 'BinarySearchTree 二叉树'], ['tool-format-html-images', 'formatHtmlImages 图片处理'], ['tool-watermark', 'watermark 水印'],
  ['tool-user-agent', 'UA 环境识别'], ['tool-notification', 'sendNotification 通知'], ['tool-guid', 'guid 标识符'], ['tool-excel', 'Excel 读取与导出'],
  ['tool-signalr', 'SignalR 连接'], ['tool-file-slice', '文件切片与合并'], ['tool-crypto', '加密、解密与 MD5'], ['tool-copy', 'copy 剪贴板'],
  ['tool-animate-number', 'animateNumber 数字动画'], ['tool-group-sort', 'groupSort 分组排序'], ['tool-search', 'search 模糊搜索'],
  ['tool-format-time', '时间格式化'], ['tool-calendar', '日历日期处理'], ['tool-request', 'Fetch 请求'], ['tool-phone-app-navigator', '手机应用跳转'],
] as const
type ToolPanel = typeof toolEntries[number][0]
type Panel = 'button' | 'theme' | 'tools' | 'markdown' | 'editor' | 'upload-img' | 'upload-file' | 'header-button' | 'dialog' | 'form' | 'table' | 'article-item' | 'backtop' | 'identifying-code' | 'ip-input' | 'notice-bar' | 'pull-to-refresh' | 'license-plate-keyboard' | 'qr-code' | 'slide-verification' | ToolPanel
const panel = ref<Panel>('button')
const formExample = ref('nested')
const tableExample = ref('basic')
const tableExamples = [['basic', '基础与操作列'], ['slots', '单元格与表头插槽'], ['render', 'render + h()'], ['jsx', '.vue 中使用 TSX'], ['selection', '复选与选择回显'], ['pagination', '分页与回调'], ['tools', '搜索、列设置与行高'], ['tree', '树形与搜索'], ['grouped', '多级表头'], ['native', '排序、筛选与合计'], ['states', '空状态与加载']]
const formExamples = [
  ['basic', '基础配置'], ['nested', '多层路径'], ['inline', '搜索与折叠'], ['details', '详情状态'],
  ['types', '选择、日期、颜色'], ['validation', '校验和 loading'], ['linkage', '字段联动'], ['slots', '自定义插槽'],
  ['media', '上传与编辑器'], ['clipboard', '复制粘贴'], ['methods', '回填与实例方法'],
]
const search = ref('')
const label = ref('创建项目')
const type = ref<DzsButtonType>('primary')
const size = ref<DzsButtonSize>('default')
const plain = ref(false)
const round = ref(false)
const disabled = ref(false)
const loading = ref(false)
const codeVisible = ref(false)
const color = ref('#7254f3')
const colors = ['#7254f3', '#409eff', '#16a085', '#e89535', '#ed6382']
const copied = ref(false)
const logs = ref<string[]>([])
const busy = ref(false)
let submitTimer: ReturnType<typeof setTimeout> | undefined
let copyTimer: ReturnType<typeof setTimeout> | undefined
const toolValue = ref('')
const debouncedValue = ref('等待输入…')
const throttleCount = ref(0)
const rawClicks = ref(0)
const cloneResult = ref('点击运行，查看深拷贝结果')
const debounced = debounce((value: string) => { debouncedValue.value = value || '输入已清空' }, 500, { maxWait: 1500 })
const throttled = throttle(() => { throttleCount.value++ }, 1000)
const entries = computed(() => [
  { id: 'button' as const, title: 'Button 按钮', subtitle: '01', group: '组件 COMPONENTS' },
  { id: 'theme' as const, title: '主题与色彩', subtitle: '↗', group: '基础 FOUNDATION' },
  { id: 'tools' as const, title: '工具函数', subtitle: '↗', group: '工具 UTILITIES' },
  ...toolEntries.map(([id, title], index) => ({ id, title, subtitle: String(index + 1).padStart(2, '0'), group: '工具 UTILITIES' })),
  { id: 'markdown' as const, title: 'Markdown 编辑器', subtitle: '02', group: '组件 COMPONENTS' },
  { id: 'editor' as const, title: 'Editor 富文本', subtitle: '03', group: '组件 COMPONENTS' },
  { id: 'upload-img' as const, title: 'UploadImg 图片上传', subtitle: '04', group: '组件 COMPONENTS' },
  { id: 'upload-file' as const, title: 'UploadFile 文件上传', subtitle: '05', group: '组件 COMPONENTS' },
  { id: 'header-button' as const, title: 'HeaderButton 顶部操作栏', subtitle: '06', group: '组件 COMPONENTS' },
  { id: 'dialog' as const, title: 'Dialog 弹窗', subtitle: '07', group: '组件 COMPONENTS' },
  { id: 'form' as const, title: 'Form 动态表单', subtitle: '08', group: '组件 COMPONENTS' },
  { id: 'table' as const, title: 'Table 表格', subtitle: '09', group: '组件 COMPONENTS' },
  { id: 'article-item' as const, title: 'ArticleItem 文章卡片', subtitle: '10', group: '组件 COMPONENTS' },
  { id: 'backtop' as const, title: 'Backtop 返回顶部', subtitle: '11', group: '组件 COMPONENTS' },
  { id: 'identifying-code' as const, title: 'IdentifyingCode 图形验证码', subtitle: '12', group: '组件 COMPONENTS' },
  { id: 'ip-input' as const, title: 'IpInput IP 地址输入', subtitle: '13', group: '组件 COMPONENTS' },
  { id: 'notice-bar' as const, title: 'NoticeBar 通知栏', subtitle: '14', group: '组件 COMPONENTS' },
  { id: 'pull-to-refresh' as const, title: 'PullToRefresh 下拉刷新', subtitle: '15', group: '组件 COMPONENTS' },
  { id: 'license-plate-keyboard' as const, title: 'LicensePlateKeyboard 车牌键盘', subtitle: '16', group: '组件 COMPONENTS' },
  { id: 'qr-code' as const, title: 'QrCode 二维码', subtitle: '17', group: '组件 COMPONENTS' },
  { id: 'slide-verification' as const, title: 'SlideVerification 滑动验证', subtitle: '18', group: '组件 COMPONENTS' },
].filter(item => item.title.toLowerCase().includes(search.value.toLowerCase())))
const navGroups = computed(() => ['组件 COMPONENTS', '基础 FOUNDATION', '工具 UTILITIES'].map(title => ({ title, items: entries.value.filter(entry => entry.group === title) })).filter(group => group.items.length))
const activeEntry = computed(() => entries.value.find(entry => entry.id === panel.value))
const code = computed(() => `<dzs-button\n  type="${type.value}"\n  size="${size.value}"${plain.value ? '\n  plain' : ''}${round.value ? '\n  round' : ''}${disabled.value ? '\n  disabled' : ''}${loading.value ? '\n  loading\n  loading-text="创建中…"' : ''}\n  @click="handleClick"\n>\n  ${label.value}\n</dzs-button>`)
const palette = computed(() => Object.entries(generateTheme(color.value)))

function changeColor(value: string) { color.value = value; setTheme(value) }
function log(message: string) { logs.value = [`${new Date().toLocaleTimeString('zh-CN', { hour12: false })}  ${message}`, ...logs.value].slice(0, 4) }
function reset() { label.value = '创建项目'; type.value = 'primary'; size.value = 'default'; plain.value = round.value = disabled.value = loading.value = false; log('已重置属性') }
async function copyCode() {
  try { await navigator.clipboard.writeText(code.value); copied.value = true; clearTimeout(copyTimer); copyTimer = setTimeout(() => copied.value = false, 1800) }
  catch { log('复制失败，请在代码面板中手动选择复制') }
}
function submit() {
  busy.value = true; log('开始提交')
  submitTimer = setTimeout(() => { busy.value = false; log('提交成功 ✓') }, 1400)
}
function cloneExample() {
  const original = { name: 'dzs-ui', date: new Date('2026-12-25'), tags: new Set(['Vue', 'TypeScript']), self: null as unknown }
  original.self = original
  const copy = deepClone(original)
  cloneResult.value = `对象独立：${copy !== original}\n循环引用：${copy.self === copy}\nDate 类型：${copy.date instanceof Date}\nSet 独立：${copy.tags !== original.tags}`
}
onMounted(() => changeColor(color.value))
onBeforeUnmount(() => { clearTimeout(submitTimer); clearTimeout(copyTimer); debounced.cancel(); throttled.cancel() })
</script>

<template>
  <div class="studio">
    <aside class="sidebar">
      <a href="#" class="brand" @click.prevent="panel = 'button'"><span class="brand-mark">d<span>z</span></span><strong>dzs<span>-ui</span></strong><span class="version">0.1.0</span></a>
      <div class="workspace"><span class="workspace-icon">◈</span><div>组件实验室<small>DEVELOPMENT WORKSPACE</small></div><span class="live-dot" /></div>
      <label class="search"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input v-model="search" placeholder="查找组件或工具…" aria-label="查找组件或工具" /><span>⌕</span></label>
      <nav aria-label="主导航">
        <div v-for="group in navGroups" :key="group.title" class="nav-group">
          <p>{{ group.title }}</p>
          <button v-for="entry in group.items" :key="entry.id" :class="{ active: panel === entry.id }" @click="panel = entry.id"><span class="nav-symbol">{{ entry.id === 'theme' ? '◐' : entry.id === 'tools' ? '⌘' : '▣' }}</span>{{ entry.title }}<small>{{ entry.subtitle }}</small></button>
        </div>
        <p v-if="!entries.length" class="empty-search">没有匹配结果</p>
      </nav>
      <div class="sidebar-note"><span>✳</span><strong>熟悉的基础，更顺手的体验。</strong><p>基于 Element Plus，让业务组件<br />保持一致，专注于你的下一次创造。</p><a href="http://127.0.0.1:5174" target="_blank" rel="noreferrer">打开文档站 ↗</a><small>先运行 pnpm dev:doc</small></div>
      <div class="sidebar-footer"><span class="live-dot" />本地开发环境<span>Vue 3 + TS</span></div>
    </aside>

    <div class="main-shell">
      <header class="topbar"><div><span class="breadcrumb-muted">工作空间</span><span class="slash">/</span>{{ panel === 'theme' ? '基础' : panel === 'tools' ? '工具' : '组件' }}<span class="slash">/</span><strong>{{ activeEntry?.title || panel }}</strong></div><div class="topbar-right"><span class="status"><i />开发预览</span><a href="http://127.0.0.1:5174" target="_blank" rel="noreferrer">使用文档 <span>↗</span></a><span class="avatar">D</span></div></header>
      <main>
        <template v-if="panel === 'button'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 01</span><h1>Button <span>按钮</span><sup>稳定</sup></h1><p>每一次交互，都从一个清晰的行动开始。</p></div><span class="element-badge"><span>◈</span> 原生 Button</span></div>
          <div class="feature-strip"><span><i>✓</i> 原生按钮属性</span><span><i>✓</i> 主题自动同步</span><span><i>✓</i> TypeScript 类型支持</span><span class="strip-tag">&lt;dzs-button /&gt;</span></div>

          <div class="playground-grid">
            <section class="card preview-card"><div class="card-heading"><h2>交互预览 <span>PLAYGROUND</span></h2><button class="text-button" @click="reset">↺ 重置</button></div><div class="preview-canvas"><div class="canvas-note"><span class="live-dot" />实时预览</div><dzs-button :type="type" :size="size" :plain="plain" :round="round" :disabled="disabled" :loading="loading" loading-text="创建中…" @click="log('click → ' + label)">{{ label }}<template #icon-right><span>↗</span></template></dzs-button><p>调整右侧属性，探索按钮的不同状态</p></div><div class="preview-toolbar"><span><span class="event-dot" />{{ logs[0] || '准备就绪，点击按钮触发事件' }}</span><button class="text-button" @click="codeVisible = !codeVisible">{{ codeVisible ? '收起代码' : '查看代码' }} <span>&lt;/&gt;</span></button></div><div v-if="codeVisible" class="code-panel"><button @click="copyCode">{{ copied ? '已复制 ✓' : '复制代码' }}</button><pre><code>{{ code }}</code></pre></div></section>
            <section class="card properties"><div class="card-heading"><h2>属性配置 <span>PROPS</span></h2><span class="settings-symbol">☷</span></div><label class="field">按钮文字 <span>label</span><input v-model="label" maxlength="30" /></label><div class="field-row"><label class="field">按钮类型 <span>type</span><select v-model="type"><option v-for="item in ['default', 'primary', 'success', 'warning', 'danger', 'info']" :key="item" :value="item">{{ item }}</option></select></label><label class="field">尺寸 <span>size</span><select v-model="size"><option v-for="item in ['default', 'large', 'medium', 'small', 'mini']" :key="item" :value="item">{{ item }}</option></select></label></div><div class="toggle-grid"><label>朴素按钮<input v-model="plain" type="checkbox" class="switch" /></label><label>圆角按钮<input v-model="round" type="checkbox" class="switch" /></label><label>加载状态<input v-model="loading" type="checkbox" class="switch" /></label><label>禁用状态<input v-model="disabled" type="checkbox" class="switch" /></label></div><div class="property-tip"><span>ⓘ</span> 支持原生按钮属性、左右图标和加载状态。</div></section>
          </div>

          <div class="section-heading"><h2>为不同场景，提供恰当反馈</h2><span>VARIANTS & STATES</span></div>
          <section class="card examples"><div class="example-row"><div class="example-info"><span class="example-index">01</span><div><h3>基础按钮</h3><p>用颜色表达操作的优先级与意图</p></div></div><div class="button-line"><dzs-button @click="log('默认按钮')">默认按钮</dzs-button><dzs-button type="primary" @click="log('主要操作')">主要操作</dzs-button><dzs-button type="success" @click="log('成功状态')">成功状态</dzs-button><dzs-button type="warning" @click="log('警告操作')">警告操作</dzs-button><dzs-button type="danger" @click="log('危险操作')">危险操作</dzs-button></div></div><div class="example-row"><div class="example-info"><span class="example-index">02</span><div><h3>轻量表达</h3><p>为次要操作保留适当的呼吸感</p></div></div><div class="button-line"><dzs-button type="primary" plain @click="log('朴素按钮')">朴素按钮</dzs-button><dzs-button type="primary" round @click="log('圆角按钮')">圆角按钮</dzs-button><dzs-button type="primary" text @click="log('文字按钮')">文字按钮 ↗</dzs-button><dzs-button type="primary" plain @click="log('图标按钮')"><template #icon-left>＋</template>图标按钮</dzs-button><dzs-button disabled>禁用状态</dzs-button></div></div><div class="example-row"><div class="example-info"><span class="example-index">03</span><div><h3>加载与尺寸</h3><p>异步操作，让等待有迹可循</p></div></div><div class="button-line"><dzs-button type="primary" :loading="busy" loading-text="提交中…" @click="submit">{{ busy ? '提交中…' : '体验异步提交' }}</dzs-button><span class="demo-divider"/><dzs-button size="large" @click="log('large')">Large</dzs-button><dzs-button @click="log('default')">Default</dzs-button><dzs-button size="small" @click="log('small')">Small</dzs-button><dzs-button size="mini" @click="log('mini')">Mini</dzs-button></div></div></section>
          <section class="theme-banner"><div class="theme-banner-icon">◐</div><div><h3>一份主题，一致体验。</h3><p>dzs-ui 与原生 Element Plus 共享色彩语言。</p></div><div class="swatches"><button v-for="item in colors" :key="item" :style="{ background: item }" :class="{ selected: color === item }" :aria-label="'主题色 ' + item" @click="changeColor(item)">{{ color === item ? '✓' : '' }}</button></div><button class="banner-link" @click="panel = 'theme'">探索主题 <span>↗</span></button></section>
        </template>

        <template v-else-if="panel === 'theme'">
          <div class="page-heading"><div><span class="eyebrow">FOUNDATION / THEME</span><h1>Theme <span>主题与色彩</span></h1><p>共用 --el- CSS 变量，让整个应用同步焕新。</p></div></div>
          <section class="card theme-lab"><div class="card-heading"><h2>主题实验室 <span>LIVE THEME</span></h2><label class="color-input">自定义颜色 <input type="color" :value="color" aria-label="自定义主题色" @input="changeColor(($event.target as HTMLInputElement).value)" /></label></div><div class="swatches"><button v-for="item in colors" :key="item" :style="{ background: item }" :aria-label="'主题色 ' + item" @click="changeColor(item)">{{ color === item ? '✓' : '' }}</button></div><div class="theme-comparison"><div><span class="eyebrow">DZS-UI</span><h3>你的业务按钮</h3><dzs-button type="primary" @click="log('dzs-ui 主题预览')">主要操作</dzs-button><dzs-button type="primary" plain>朴素按钮</dzs-button></div><div><span class="eyebrow">ELEMENT PLUS</span><h3>原生组件，同步变化</h3><el-button type="primary" @click="log('Element Plus 主题预览')">主要操作</el-button><el-button type="primary" plain>朴素按钮</el-button></div></div><div class="palette"><div v-for="[key, value] in palette" :key="key"><span :style="{ background: value }"/><code>{{ key.replace('--el-color-', '') }}</code><small>{{ value }}</small></div></div></section><section class="card code-help"><h2>运行时切换主题</h2><pre><code>import { setTheme } from 'dzs-ui/tools/color'

setTheme('{{ color }}')</code></pre><p>完整生成 light-3 / 5 / 7 / 8 / 9 与 dark-2 色阶，适配悬停、禁用与激活状态。</p></section>
        </template>

        <template v-else-if="panel === 'tools'">
          <div class="page-heading"><div><span class="eyebrow">UTILITIES / ESSENTIALS</span><h1>Tools <span>工具函数</span></h1><p>独立模块、完整类型，日常开发中刚刚好的小帮手。</p></div></div>
          <div class="tools-grid"><section class="card tool-card"><span class="tool-number">01 / DEBOUNCE</span><h2>防抖，让输入从容一点。</h2><p>停止输入 500ms 后执行，最长等待 1500ms。</p><input v-model="toolValue" placeholder="试着连续输入…" aria-label="防抖演示输入" @input="debounced(toolValue)" /><div class="tool-output">执行结果 <strong>{{ debouncedValue }}</strong></div><code>debounce(fn, 500, { maxWait: 1500 })</code></section><section class="card tool-card"><span class="tool-number">02 / THROTTLE</span><h2>节流，保持恰当的频率。</h2><p>快速点击按钮，每 1000ms 最多执行一次。</p><dzs-button type="primary" @click="rawClicks++; throttled()">快速点击试试 ↗</dzs-button><div class="stat-pair"><div><strong>{{ rawClicks }}</strong><span>点击次数</span></div><div><strong>{{ throttleCount }}</strong><span>实际执行</span></div></div><code>throttle(fn, 1000)</code></section><section class="card tool-card"><span class="tool-number">03 / DEEP CLONE</span><h2>深拷贝，妥善保留对象关系。</h2><p>支持循环引用、Date、RegExp、Map 与 Set。</p><dzs-button type="primary" plain @click="cloneExample">运行深拷贝</dzs-button><pre class="clone-output">{{ cloneResult }}</pre><code>deepClone&lt;T&gt;(value: T): T</code></section></div>
        </template>
        <template v-else-if="panel.startsWith('tool-')">
          <div class="page-heading"><div><span class="eyebrow">UTILITY / {{ activeEntry?.subtitle }}</span><h1>{{ activeEntry?.title }}</h1><p>交互示例与返回结果在本地运行，不需要额外服务。</p></div></div>
          <section class="card migration-playground"><ToolCatalogDemo :name="panel.slice(5)" /></section>
        </template>
        <template v-else-if="panel === 'markdown'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 02</span><h1>Markdown <span>编辑器</span></h1><p>编辑、预览与 AI 流式输出，资源随组件本地化。</p></div></div>
          <section class="card migration-playground"><MarkdownDemo /></section>
          <section class="card migration-playground"><MarkdownDemo variant="stream" /></section>
        </template>
        <template v-else-if="panel === 'editor'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 03</span><h1>Editor <span>富文本</span></h1><p>TinyMCE 本地自托管，不需要 Tiny Cloud API key。</p></div></div>
          <section class="card migration-playground"><EditorDemo /></section>
        </template>
        <template v-else-if="panel === 'upload-img'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 04</span><h1>UploadImg <span>图片上传</span></h1><p>本地选图、自定义上传和详情预览。</p></div></div>
          <section class="card migration-playground"><UploadImgDemo /></section>
          <section class="card migration-playground"><UploadImgDemo variant="custom" /></section>
          <section class="card migration-playground"><UploadImgDemo variant="details" /></section>
        </template>
        <template v-else-if="panel === 'upload-file'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 05</span><h1>UploadFile <span>文件上传</span></h1><p>基于 el-upload，支持拖拽、按钮和自定义上传。</p></div></div>
          <section class="card migration-playground"><UploadFileDemo /></section>
          <section class="card migration-playground"><UploadFileDemo variant="button" /></section>
          <section class="card migration-playground"><UploadFileDemo variant="custom" /></section>
        </template>
        <template v-else-if="panel === 'header-button'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 06</span><h1>HeaderButton <span>顶部操作栏</span></h1><p>权限控制、Excel 导入、导出及批量删除确认。</p></div></div>
          <section class="card migration-playground"><HeaderButtonDemo /></section>
          <section class="card migration-playground"><HeaderButtonDemo variant="permissions" /></section>
          <section class="card migration-playground"><HeaderButtonDemo variant="slots" /></section>
        </template>
        <template v-else-if="panel === 'dialog'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 07</span><h1>Dialog <span>弹窗</span></h1><p>兼容原接口，支持拖动、横向缩放和全屏切换。</p></div></div>
          <section class="card migration-playground"><DialogDemo /></section>
          <section class="card migration-playground"><DialogDemo variant="legacy" /></section>
          <section class="card migration-playground"><DialogDemo variant="custom" /></section>
        </template>
        <template v-else-if="panel === 'form'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 08</span><h1>Form <span>动态表单</span></h1><p>合并原配置与搜索表单，完整支持 user.profile.name 多层字段路径。</p></div></div>
          <section class="card migration-playground">
            <label class="demo-row">选择示例 <select v-model="formExample"><option v-for="entry in formExamples" :key="entry[0]" :value="entry[0]">{{ entry[1] }}</option></select></label>
            <FormDemo v-if="['basic', 'nested', 'inline', 'details'].includes(formExample)" :key="formExample" :variant="formExample as 'basic' | 'nested' | 'inline' | 'details'" />
            <FormAdvancedDemo v-else :key="formExample" :variant="formExample as 'types' | 'validation' | 'linkage' | 'slots' | 'media' | 'clipboard' | 'methods'" />
          </section>
        </template>
        <template v-else-if="panel === 'table'">
          <div class="page-heading"><div><span class="eyebrow">COMPONENT / 09</span><h1>Table <span>表格</span></h1><p>兼容两边的配置，支持 render、TSX、插槽及侧栏工具。</p></div></div>
          <section class="card migration-playground">
            <label class="demo-row">选择示例 <select v-model="tableExample"><option v-for="entry in tableExamples" :key="entry[0]" :value="entry[0]">{{ entry[1] }}</option></select></label>
            <TableJsxDemo v-if="tableExample === 'jsx'" />
            <TableDemo v-else :key="tableExample" :variant="tableExample as 'basic' | 'slots' | 'render' | 'selection' | 'pagination' | 'tools' | 'tree' | 'grouped' | 'native' | 'states'" />
          </section>
        </template>
        <template v-else-if="panel === 'article-item'"><div class="page-heading"><div><h1>ArticleItem <span>文章卡片</span></h1></div></div><section class="card migration-playground"><ArticleItemDemo /><ArticleItemDemo variant="placement" /><ArticleItemDemo variant="error" /><ArticleItemDemo variant="scroll" /></section></template>
        <template v-else-if="panel === 'backtop'"><div class="page-heading"><div><h1>Backtop <span>返回顶部</span></h1></div></div><section class="card migration-playground"><BacktopDemo /></section></template>
        <template v-else-if="panel === 'identifying-code'"><div class="page-heading"><div><h1>IdentifyingCode <span>图形验证码</span></h1></div></div><section class="card migration-playground"><IdentifyingCodeDemo /><IdentifyingCodeDemo custom /></section></template>
        <template v-else-if="panel === 'ip-input'"><div class="page-heading"><div><h1>IpInput <span>IP 地址输入</span></h1></div></div><section class="card migration-playground"><IpInputDemo /><IpInputDemo variant="state" /></section></template>
        <template v-else-if="panel === 'notice-bar'"><div class="page-heading"><div><h1>NoticeBar <span>通知栏</span></h1></div></div><section class="card migration-playground"><NoticeBarDemo /></section></template>
        <template v-else-if="panel === 'pull-to-refresh'"><div class="page-heading"><div><h1>PullToRefresh <span>下拉刷新</span></h1></div></div><section class="card migration-playground"><PullToRefreshDemo /></section></template>
        <template v-else-if="panel === 'license-plate-keyboard'"><div class="page-heading"><div><h1>LicensePlateKeyboard <span>车牌键盘</span></h1></div></div><section class="card migration-playground"><LicensePlateDemo /></section></template>
        <template v-else-if="panel === 'qr-code'"><div class="page-heading"><div><h1>QrCode <span>二维码</span></h1><p>表单实时生成普通文本、WiFi、名片、邮件、电话、短信、地图和日历二维码。</p></div></div><section class="card migration-playground"><QrCodeDemo /></section></template>
        <template v-else-if="panel === 'slide-verification'"><div class="page-heading"><div><h1>SlideVerification <span>滑动验证</span></h1><p>Pointer Events 与动画帧更新，桌面拖动更稳定。</p></div></div><section class="card migration-playground"><SlideVerificationDemo /></section></template>
        <footer class="page-footer"><span><strong>dzs-ui</strong> · 为专注创造而构建</span><span>Vue 3 <i>·</i> TypeScript <i>·</i> Element Plus</span></footer>
      </main>
    </div>
  </div>
</template>
