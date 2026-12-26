<script setup lang="ts">
import CalendarToolDemo from '../demos/calendar-tool-demo.vue'
</script>

# getCalendar 日历与农历换算

日历工具返回公历、农历、星期、生肖、节气和节日，也支持把农历日期换算成公历日期。页面示例使用组件库自己的样式，代码默认折叠。

## 效果展示

<DemoBlock>
<CalendarToolDemo mode="calendar" />
<template #source>

```ts
import { getCalendar } from 'dzs-ui/tools/calendar'

const result = getCalendar('2026-12-25')
```

</template>
</DemoBlock>

## 基础用法

```ts
import { getCalendar } from 'dzs-ui/tools/calendar'

const result = getCalendar({
  time: '2026-12-25 20:33:30',
  success: value => console.log(value),
})
```

### 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| option | 配置对象或需要转换的时间，可直接传时间值 | 当前时间 |
| option.time | 需要转换的时间，支持字符串、Date、时间戳 | 当前时间 |
| option.success | 成功回调，参数为完整日历对象 | — |
| option.fail | 日期无效时的失败回调 | — |

### 返回值

返回日历对象：

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| gregorianYear / gregorianMonth / gregorianDay | `string \| null` | 公历年、月、日；月日为两位数 |
| weekday | `string \| null` | 星期一至星期日 |
| hours / minutes / seconds | `string \| null` | 时、分、秒；两位数 |
| lunarYear / lunarMonth / lunarDay | `string \| null` | 农历年、月、日 |
| lunarYearCn | `string` | 农历天干地支纪年 |
| lunarMonthCn / lunarDayCn | `string` | 农历中文月、日 |
| zodiacYear | `string` | 农历生肖 |
| solarTerm | `string` | 节气；没有时为空字符串 |
| gregorianFestival | `string` | 公历节日；没有时为空字符串 |
| lunarFestival | `string` | 农历节日；没有时为空字符串 |

## 农历转公历

<DemoBlock>
<CalendarToolDemo mode="lunar-to-solar" />
<template #source>

```ts
import { getSolarByLunar } from 'dzs-ui/tools/calendar'

const result = getSolarByLunar({ year: 2027, month: '正月', day: '初一' })
```

</template>
</DemoBlock>

### 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| year | 农历绝对年份；与 offset 二选一 | 当前农历年 |
| offset | 相对当前农历年的偏移量 | 0 |
| month | 农历月份，可传 `1`–`12`、`'1'`–`'12'`、`一月`–`十二月`、`正月`、`冬月`、`腊月`；可加 `闰` 前缀 | 必填 |
| day | 农历日期，可传 `1`–`30` 或 `初一`–`三十` 等中文日期 | 初一 |
| isLeap | 是否为闰月；月份必须是当年实际闰月 | `true`、`false`；默认 false |
| hours / minutes / seconds | 需要换算的时分秒 | 0 |
| success / fail | 成功或失败回调 | — |

### 返回值

成功时返回对象：

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| date | `Date` | 公历 Date 对象 |
| gregorianYear / gregorianMonth / gregorianDay | `number` | 公历年、月、日 |
| weekday | `string` | 公历星期 |
| hours / minutes / seconds | `number` | 公历时、分、秒 |
| datetime | `string` | `yyyy-MM-dd HH:mm:ss` 格式的公历时间 |
| lunar | `string` | 农历数字回显 |
| lunarCn | `string` | 农历中文回显 |

换算失败时返回 `undefined` 并触发 fail 回调。

## 导入

```ts
import { getCalendar, getSolarByLunar } from 'dzs-ui/tools/calendar'
```
