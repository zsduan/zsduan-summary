<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { guid, getUserAgent, phoneAppNavigator, formatHtmlImages } from '../../src/tools/index'
import { groupSort } from '../../src/tools/group-sort'
import search from '../../src/tools/search'
import { formatTime } from '../../src/tools/format-time'
import { getCalendar } from '../../src/tools/calendar'
import { createRequestUrl } from '../../src/tools/request/fetch'
import { MD5 } from '../../src/tools/crypto'
import copy from '../../src/tools/copy'
import animateNumber from '../../src/tools/animate-number'
import watermark, { clearWatermark } from '../../src/tools/watermark'
import { debounce } from '../../src/tools/debounce'
import { throttle } from '../../src/tools/throttle'
import { deepClone } from '../../src/tools/deep-clone'
import { generateTheme, hexToRgb } from '../../src/tools/color'
import { sendNotification } from '../../src/tools/notification'
import BinarySearchTree from '../../src/tools/binary-tree'

const props = defineProps<{ name: string }>()
const result = ref('点击按钮运行示例')
const number = ref(0)
const counter = ref(0)
const notificationType = ref<'success' | 'warning' | 'info' | 'error'>('success')
const notificationTitle = ref('操作成功')
const notificationMessage = ref('数据已保存，页面内通知正常显示。')
const sourceHtml = '<img src="/demo/tool-image.svg" width="1300" alt="本地静态示例图">'
const processedHtml = formatHtmlImages({ html: sourceHtml })
const addDebounced = debounce(() => { counter.value++; result.value = `防抖回调执行 ${counter.value} 次` }, 300)
const addThrottled = throttle(() => { counter.value++; result.value = `节流回调执行 ${counter.value} 次` }, 1000)

async function run() {
  try {
    switch (props.name) {
      case 'debounce': addDebounced(); result.value = '已触发；停止点击 300ms 后执行'; break
      case 'throttle': addThrottled(); result.value = '已触发；时间窗口内最多执行一次'; break
      case 'deep-clone': { const source = { label: '原对象', tags: ['Vue', '工具'] }; result.value = JSON.stringify({ source, clone: deepClone(source) }, null, 2); break }
      case 'color': result.value = JSON.stringify({ rgb: hexToRgb('#409eff'), theme: generateTheme('#409eff') }, null, 2); break
      case 'guid': result.value = guid(); break
      case 'user-agent': result.value = JSON.stringify(getUserAgent(), null, 2); break
      case 'phone-app-navigator': result.value = phoneAppNavigator(); break
      case 'format-html-images': result.value = formatHtmlImages({ html: '<p><img src="/assets/demo.png"></p>', imageBaseUrl: 'https://example.com' }); break
      case 'group-sort': result.value = JSON.stringify(groupSort({ list: [{ name: '乙', age: 20 }, { name: '甲', age: 18 }], key: 'age' }), null, 2); break
      case 'search': result.value = JSON.stringify(search({ data: [{ name: '按钮' }, { name: '表格' }], keyword: '按', key: 'name' }), null, 2); break
      case 'format-time': result.value = formatTime({ date: '2026-12-25 09:08:07', format: 'yyyy-MM-dd HH:mm:ss' }); break
      case 'calendar': result.value = JSON.stringify(getCalendar('2026-12-25'), null, 2); break
      case 'request': result.value = createRequestUrl('/api/users', { page: 1, pageSize: 10 }); break
      case 'crypto': result.value = `MD5("dzs-ui") = ${MD5('dzs-ui')}`; break
      case 'copy': result.value = await copy('dzs-ui clipboard demo') ? '已复制示例文本' : '复制失败，请在 localhost 或 HTTPS 下测试'; break
      case 'animate-number': number.value = 0; animateNumber({ element: document.querySelector<HTMLElement>('#tool-number')!, end: 1280, duration: 900 }); break
      case 'watermark': watermark({ watermark_txt: 'dzs-ui · 内部资料', watermark_alpha: 0.38, watermark_color: '#334155', watermark_fontsize: '22px', watermark_width: 260, watermark_height: 110, watermark_rows: 6, watermark_cols: 8, watermark_x_space: 90, watermark_y_space: 65, watermark_angle: 24 }); result.value = '已添加高对比度水印；点击清除水印可移除'; break
      case 'notification': await sendNotification({ title: notificationTitle.value, msg: notificationMessage.value, type: notificationType.value, system: false, duration: 5000 }); result.value = `${notificationType.value} 类型的 Element Plus 页面通知已发送`; break
      case 'excel': result.value = '选择本地 Excel 文件后调用 readeExcel(file)'; break
      case 'file-slice': result.value = 'fileSliceMerge 可把 File 切成 Blob 分片；请选择真实文件后按文档示例处理'; break
      case 'signalr': result.value = 'SignalR 需要提供服务端 Hub 地址；本页不连接外部服务'; break
      case 'socket': result.value = 'WebSocket 使用 createSocket({ url, onMessage })；需要你自己的 ws(s) 服务'; break
      case 'sse': result.value = 'SSE 使用 createSse({ url, onMessage })；需要你自己的事件流服务'; break
      default: result.value = '可从下方代码复制后在项目中运行'
    }
  } catch (error) { result.value = error instanceof Error ? error.message : String(error) }
}

onMounted(() => {
  if (props.name === 'user-agent') result.value = JSON.stringify(getUserAgent(), null, 2)
  if (props.name === 'phone-app-navigator') result.value = phoneAppNavigator()
  if (props.name === 'binary-tree') {
    const tree = new BinarySearchTree([8, 3, 10, 3])
    const duplicate = tree.find(3)
    tree.remove(8)
    result.value = `find(3) → ${JSON.stringify(duplicate)}\nremove(8) → true\ngetMinNode() → ${JSON.stringify(tree.getMinNode())}\ngetMaxNode() → ${JSON.stringify(tree.getMaxNode())}`
  }
})
</script>

<template>
  <div class="tool-catalog-demo">
    <div v-if="name === 'notification'" class="tool-notification-demo">
      <h3>通知类型</h3>
      <div class="tool-notification-demo__types">
        <el-button type="success" @click="notificationType = 'success'; notificationTitle = '操作成功'; run()">成功通知</el-button>
        <el-button type="warning" @click="notificationType = 'warning'; notificationTitle = '操作提醒'; run()">警告通知</el-button>
        <el-button type="info" @click="notificationType = 'info'; notificationTitle = '消息通知'; run()">普通通知</el-button>
        <el-button type="danger" @click="notificationType = 'error'; notificationTitle = '操作失败'; run()">错误通知</el-button>
      </div>
      <el-input v-model="notificationMessage" aria-label="通知内容" />
      <pre class="tool-catalog-demo__result" aria-live="polite">{{ result }}</pre>
    </div>
    <div v-else-if="name === 'format-html-images'" class="tool-image-demo">
      <h3>原始尺寸</h3>
      <div class="tool-image-demo__original" v-html="sourceHtml" />
      <h3>处理后的尺寸（自适应容器）</h3>
      <div class="tool-image-demo__processed" v-html="processedHtml" />
      <pre class="tool-catalog-demo__result">{{ processedHtml }}</pre>
    </div>
    <div v-else class="tool-catalog-demo__actions">
      <el-button v-if="name !== 'user-agent' && name !== 'phone-app-navigator' && name !== 'binary-tree'" type="primary" @click="run">运行示例</el-button>
      <el-button v-if="name === 'watermark'" @click="clearWatermark(); result = '水印已清除'">清除水印</el-button>
      <span v-if="name === 'animate-number'" id="tool-number">{{ number }}</span>
      <div v-if="name === 'watermark'" class="tool-watermark-preview">水印预览区域 · dzs-ui 水印应覆盖整个区域</div>
      <pre class="tool-catalog-demo__result" aria-live="polite">{{ result }}</pre>
    </div>
  </div>
</template>

<style scoped>
.tool-catalog-demo { display: grid; gap: 14px; }
.tool-catalog-demo__actions { display: flex; align-items: center; gap: 8px; }
.tool-catalog-demo__result { margin: 0; padding: 14px; min-height: 48px; border-radius: 7px; background: var(--el-fill-color-light); color: var(--el-text-color-primary); white-space: pre-wrap; overflow-wrap: anywhere; font: 13px/1.65 ui-monospace, Consolas, monospace; }
.tool-image-demo,.tool-notification-demo { display: grid; gap: 12px; min-width: 0; }
.tool-image-demo h3,.tool-notification-demo h3 { margin: 0; font-size: 15px; }
.tool-image-demo__original,.tool-image-demo__processed { min-width: 0; overflow: hidden; border: 1px solid var(--el-border-color-lighter); border-radius: 6px; }
.tool-image-demo__original :deep(img) { display: block; max-width: none; height: auto; }
.tool-image-demo__processed :deep(img) { display: block; }
.tool-notification-demo__types { display: flex; flex-wrap: wrap; gap: 8px; }
.tool-watermark-preview { min-height: 160px; display: grid; place-items: center; border: 1px dashed var(--el-border-color); border-radius: 8px; color: var(--el-text-color-secondary); background: var(--el-fill-color-lighter); }
</style>
