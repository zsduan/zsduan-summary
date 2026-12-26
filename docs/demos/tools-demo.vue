<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { debounce, throttle, deepClone } from '../../src/tools'
import * as dzsTools from '../../src/tools'
defineProps<{ name: 'debounce' | 'throttle' | 'deep-clone' | 'all' }>()
const value = ref('')
const result = ref('等待输入')
const clicks = ref(0)
const runs = ref(0)
const cloned = ref('')
const overall = ref({ debounce: '未运行', throttle: '未运行', deepClone: '未运行', primary: '未运行' })
const search = debounce((text: string) => result.value = text || '空字符串', 400, { maxWait: 1200 })
const count = throttle(() => runs.value++, 1000)
const saveAll = dzsTools.debounce((text: string) => { overall.value.debounce = text }, 300)
const reportAll = dzsTools.throttle((top: number) => { overall.value.throttle = String(top) }, 100)
function runAll() {
  const copy = dzsTools.deepClone({ name: 'dzs-ui' })
  const theme = dzsTools.generateTheme('#409eff')
  overall.value = { debounce: '等待 300ms…', throttle: '未运行', deepClone: copy.name, primary: theme['--el-color-primary'] }
  saveAll('hello')
  reportAll(120)
}
function clone() {
  const source = { date: new Date(), self: null as unknown }
  source.self = source
  const copy = deepClone(source)
  cloned.value = `副本与原对象独立：${copy !== source}；循环引用保留：${copy.self === copy}；Date 类型保留：${copy.date instanceof Date}`
}
onBeforeUnmount(() => { search.cancel(); count.cancel(); saveAll.cancel(); reportAll.cancel() })
</script>
<template>
  <div class="demo-box">
    <template v-if="name === 'debounce'">
      <h3>防抖演示</h3>
      <p>停止输入 400ms 后执行，连续输入最长等待 1200ms。</p>
      <div class="demo-row"><input v-model="value" placeholder="试着连续输入…" aria-label="防抖输入" @input="search(value)" /></div>
      <div class="demo-status">执行结果：{{ result }}</div>
    </template>
    <template v-else-if="name === 'throttle'">
      <h3>节流演示</h3>
      <p>连续点击，每 1000ms 最多执行一次。</p>
      <div class="demo-row"><dzs-button type="primary" @click="clicks++; count()">连续点击</dzs-button></div>
      <div class="demo-status">点击 {{ clicks }} 次 / 执行 {{ runs }} 次</div>
    </template>
    <template v-else-if="name === 'deep-clone'">
      <h3>深拷贝演示</h3>
      <div class="demo-row"><dzs-button type="primary" @click="clone">验证循环引用与 Date</dzs-button></div>
      <div class="demo-status">{{ cloned || '点击按钮查看复制结果。' }}</div>
    </template>
    <template v-else>
      <p>通过一个入口调用 4 个工具模块，点击查看执行结果。</p>
      <div class="demo-row"><dzs-button type="primary" @click="runAll">运行整体导入示例</dzs-button></div>
      <div class="demo-status" aria-live="polite"><div>debounce → {{ overall.debounce }}</div><div>throttle → {{ overall.throttle }}</div><div>deepClone → {{ overall.deepClone }}</div><div>generateTheme → {{ overall.primary }}</div></div>
    </template>
  </div>
</template>
