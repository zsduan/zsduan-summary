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
| option.time | 支持字符串、Date、毫秒时间戳（含 0）。`YYYY-MM-DD` 按本地日期解析，带时区的时间先换算为本地时间 | 当前时间 |
| option.success | 成功回调，参数为完整日历对象 | — |
| option.fail | 日期无效时的失败回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| getCalendar(option) | `CalendarResult` | 公历与农历日历对象，字段见下表；success 接收同一对象，日期无效时触发 fail 并抛出错误 |

双向换算均覆盖农历 1900 年至 2049 年，对应公历 `1900-01-31` 至 `2050-01-22`（含首尾两日）。`getCalendar` 收到越界日期时触发 `fail` 并抛出错误。将结果传回 `getSolarByLunar` 时请同时传入 `isLeap`，以区分同名月份。

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| gregorianYear | `string \| null` | 公历年份，如 `2026` |
| gregorianMonth | `string \| null` | 公历月份，两位数，如 `01`、`12` |
| gregorianDay | `string \| null` | 公历日号，两位数，如 `01`、`25` |
| weekday | `string \| null` | 星期一至星期日 |
| hours | `string \| null` | 小时，两位数，`00`–`23` |
| minutes | `string \| null` | 分钟，两位数，`00`–`59` |
| seconds | `string \| null` | 秒，两位数，`00`–`59` |
| lunarYear | `string \| null` | 农历年份数字字符串 |
| lunarMonth | `string \| null` | 农历月份数字字符串 |
| isLeap | `boolean` | 是否为闰月，闰月的 `lunarMonthCn` 含“闰”字 |
| lunarDay | `string \| null` | 农历日号数字字符串 |
| lunarYearCn | `string` | 农历天干地支纪年 |
| lunarMonthCn | `string` | 农历中文月份，如 `正月`、`冬月`、`腊月` |
| lunarDayCn | `string` | 农历中文日号，如 `初一`、`十五`、`三十` |
| zodiacYear | `string` | 农历生肖：鼠、牛、虎、兔、龙、蛇、马、羊、猴、鸡、狗、猪 |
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
| year | 农历年份，显式指定时忽略 `offset` | 当前农历年 |
| offset | 相对当前农历年的偏移量 | 0 |
| month | 农历月份，可传 `1`–`12`、`'1'`–`'12'`、`一月`–`十二月`、`正月`、`冬月`、`腊月`；可加 `闰` 前缀 | 必填 |
| day | 农历日期，可传 `1`–`30` 或 `初一`–`三十` 等中文日期 | 初一 |
| isLeap | 是否为闰月；月份必须是当年实际闰月 | `true`、`false`；默认 false |
| hours / minutes / seconds | 需要换算的时分秒 | 0 |
| success / fail | 成功或失败回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| getSolarByLunar(options) | `LunarToSolarResult \| undefined` | 成功时返回下表对象，success 接收同一对象；换算失败时返回 `undefined` 并触发 fail |

时分秒按运行环境的本地时区解释。若指定时刻因夏令时切换而不存在，`getSolarByLunar` 会触发 `fail` 并返回 `undefined`。例如纽约在 2026 年 3 月 8 日跳过了凌晨 2 点到 3 点之间的时刻，当天的 `02:30` 无法换算。

成功时返回以下字段。

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| date | `Date` | 公历 Date 对象 |
| gregorianYear | `number` | 公历年份，如 `2027` |
| gregorianMonth | `number` | 公历月份，1–12 |
| gregorianDay | `number` | 公历日号，1–31 |
| weekday | `string` | 公历星期 |
| hours | `number` | 公历小时，0–23 |
| minutes | `number` | 公历分钟，0–59 |
| seconds | `number` | 公历秒，0–59 |
| datetime | `string` | `yyyy-MM-dd HH:mm:ss` 格式的公历时间 |
| lunar | `string` | 农历数字回显 |
| lunarCn | `string` | 农历中文回显 |

## 导入

```ts
import { getCalendar, getSolarByLunar } from 'dzs-ui/tools/calendar'
```
