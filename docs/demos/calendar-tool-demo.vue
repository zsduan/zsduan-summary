<script setup lang="ts">
import { computed, ref } from 'vue'
import { getCalendar, getSolarByLunar } from '../../src/tools/calendar'

const { mode } = defineProps<{ mode: 'calendar' | 'lunar-to-solar' }>()
const date = ref('2026-12-25')
const calendar = computed(() => {
  try { return getCalendar(date.value) }
  catch { return undefined }
})
const lunarResult = computed(() => getSolarByLunar({ year: 2027, month: '正月', day: '初一' }))
</script>

<template>
  <div class="calendar-tool-demo">
    <template v-if="mode === 'calendar'">
      <h3>效果展示</h3>
      <div v-if="calendar" class="calendar-card">
        <div class="calendar-card__festival">{{ calendar.gregorianFestival || '暂无节日' }}</div>
        <div class="calendar-card__week">{{ calendar.weekday }}</div>
        <strong>{{ calendar.gregorianDay }}</strong>
        <div>{{ calendar.lunarMonthCn }}{{ calendar.lunarDayCn }}</div>
      </div>
      <p v-else>所选日期超出农历数据范围，请重新选择。</p>
      <h3>基础用法</h3>
      <el-date-picker v-model="date" type="date" value-format="YYYY-MM-DD" />
      <pre class="calendar-result">{{ JSON.stringify(calendar, null, 2) }}</pre>
    </template>
    <template v-else>
      <h3>农历转公历</h3>
      <div class="calendar-result calendar-result--inline">{{ lunarResult?.datetime || '换算失败' }}</div>
      <p class="calendar-note">示例：2027 年正月初一，返回公历日期、星期、时分秒和中文农历回显。</p>
      <pre class="calendar-result">{{ JSON.stringify(lunarResult, null, 2) }}</pre>
    </template>
  </div>
</template>

<style scoped>
.calendar-tool-demo { display: grid; gap: 14px; }
.calendar-tool-demo h3 { margin: 0; font-size: 16px; }
.calendar-card { width: 140px; padding: 14px 12px; border-radius: 10px; background: var(--el-bg-color); box-shadow: 0 2px 10px #0002; }
.calendar-card__festival { color: var(--el-color-primary); font-size: 14px; }
.calendar-card__week { color: var(--el-text-color-secondary); font-size: 13px; }
.calendar-card strong { display: block; margin: 8px 0; font-size: 34px; line-height: 1; }
.calendar-card div:last-child { font-size: 13px; }
.calendar-result { margin: 0; padding: 12px; max-height: 260px; overflow: auto; border-radius: 6px; background: var(--el-fill-color-light); white-space: pre-wrap; font: 12px/1.6 ui-monospace, Consolas, monospace; }
.calendar-result--inline { font-size: 18px; color: var(--el-color-primary); }
.calendar-note { margin: 0; color: var(--el-text-color-secondary); font-size: 13px; }
</style>
