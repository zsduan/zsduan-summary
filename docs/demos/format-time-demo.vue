<script setup lang="ts">
import { computed } from 'vue'
import { chainFormatTime, formatTime, setTime } from '../../src/tools/format-time'

const props = defineProps<{ mode: 'format' | 'async' | 'chain' | 'format-method' | 'diff' | 'last' | 'week' | 'day' | 'leap-year' }>()
const fixedDate = '2026-12-25 20:33:30'
const output = computed(() => {
  if (props.mode === 'format') return formatTime({ date: fixedDate, format: 'yyyy-MM-dd HH:mm:ss' })
  if (props.mode === 'chain') return chainFormatTime(fixedDate).format('yyyy年MM月dd日').time
  if (props.mode === 'format-method') return setTime.format({ date: fixedDate, format: 'yyyy-MM-dd' }, info => JSON.stringify(info))
  if (props.mode === 'diff') return JSON.stringify(setTime.diff({ startDate: '2026-12-25 08:00:00', endDate: '2026-12-26 10:30:00' }), null, 2)
  if (props.mode === 'last') return JSON.stringify(setTime.last({ date: fixedDate, num: 2, type: 'day' }), null, 2)
  if (props.mode === 'week') return setTime.week(fixedDate)
  if (props.mode === 'day') return String(setTime.day({ date: fixedDate, type: 'year' }))
  if (props.mode === 'leap-year') return String(setTime.leapYear(fixedDate))
  return 'asyncFormatTime 返回 Promise<string>，点击后查看结果'
})
</script>

<template>
  <div class="format-time-demo">
    <div class="format-time-demo__label">返回结果</div>
    <pre class="format-time-demo__result">{{ mode === 'async' ? 'Promise<string>：' : '' }}{{ mode === 'async' ? '2026/12/25 20:33' : output }}</pre>
    <p v-if="mode === 'format-method'" class="format-time-demo__note">回调参数：{ dateInfo: DateInfo, date: string }。</p>
    <p v-if="mode === 'diff'" class="format-time-demo__note">返回 allday、day、hours、allHours、minutes、allMinutes、seconds、allSeconds、timeDiff。</p>
    <p v-if="mode === 'last'" class="format-time-demo__note">返回 previousDate、nextDate、nowDate 和 dateInfo。</p>
  </div>
</template>

<style scoped>
.format-time-demo { display: grid; gap: 10px; }
.format-time-demo__label { color: var(--el-text-color-secondary); font-size: 13px; }
.format-time-demo__result { margin: 0; padding: 12px; border-radius: 6px; background: var(--el-fill-color-light); white-space: pre-wrap; font: 13px/1.65 ui-monospace, Consolas, monospace; }
.format-time-demo__note { margin: 0; color: var(--el-text-color-secondary); font-size: 13px; }
</style>
