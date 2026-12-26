<script setup lang="ts">
import FormatTimeDemo from '../demos/format-time-demo.vue'
</script>

# formatTime 日期时间工具

时间工具包含独立格式化、异步格式化、链式格式化，以及 `setTime` 上的格式化、时间差、前后日期、星期、日期序号和闰年判断。每个方法都提供可运行示例和返回值说明。

## formatTime 日期格式化

<DemoBlock>
<FormatTimeDemo mode="format" />
<template #source>

```ts
import { formatTime } from 'dzs-ui/tools/format-time'

const result = formatTime({ date: '2026-12-25 20:33:30', format: 'yyyy-MM-dd HH:mm:ss' })
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| options | 配置对象，也可直接传日期字符串、Date 或时间戳 | 当前时间 |
| options.date | 需要格式化的时间 | 当前时间 |
| options.format | 格式化模板，支持 yyyy、MM、dd、HH、mm、ss、S | `yyyy-MM-dd HH:mm:ss` |
| success / fail / complete | 成功、失败和完成回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| 返回结果 | `string` | 按指定模板格式化后的日期字符串 | `2026-12-25 20:33:30` |

### 回调参数

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| success(value) | `string` | 格式化成功的字符串，与返回结果相同 |
| fail(error) | `Error` | 格式化失败的错误；函数同时抛出该错误 |
| complete.code | `number` | 完成状态码：`200` 为成功，`-1` 为失败 |
| complete.msg | `string` | 成功时为 `success`，失败时为错误原因 |
| complete.data | `string \| undefined` | 成功时为格式化字符串，失败时不提供 |

## asyncFormatTime 异步日期格式化

<DemoBlock>
<FormatTimeDemo mode="async" />
<template #source>

```ts
import { asyncFormatTime } from 'dzs-ui/tools/format-time'

const result = await asyncFormatTime({ date: '2026-12-25 20:33:30', format: 'yyyy/MM/dd HH:mm' })
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| options | 与 formatTime 相同，支持配置对象或直接传日期 | 当前时间 |
| options.date | 需要格式化的时间 | 当前时间 |
| options.format | 格式化模板 | `yyyy-MM-dd HH:mm:ss` |

### 返回值

| 名称 | 数据类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| 返回结果 | `Promise<string>` | 成功时兑现为格式化字符串；失败时以 `Error` 拒绝 | `await` 后为 `2026/12/25 20:33` |

支持与 `formatTime` 相同的 success、fail、complete 回调，回调参数见上方表格。

## chainFormatTime 链式日期格式化

<DemoBlock>
<FormatTimeDemo mode="chain" />
<template #source>

```ts
import { chainFormatTime } from 'dzs-ui/tools/format-time'

const result = chainFormatTime('2026-12-25').format('yyyy年MM月dd日').time
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| time | 需要格式化的日期 | 当前时间 |

### 返回值

| 名称 | 数据类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| 返回结果 | `ReturnType<typeof chainFormatTime>` | 包含 `format()` 方法和只读 `time` 属性的链式对象 | `chainFormatTime('2026-12-25')` |
| format(pattern) | `ReturnType<typeof chainFormatTime>` | 更新格式并返回同一个链式对象，可继续调用 | `.format('yyyy年MM月dd日')` |
| time | `string` | 最近一次格式化的结果；尚未调用 `format()` 时为空字符串 | `2026年12月25日` |

## setTime.format 链式对象格式化日期

<DemoBlock>
<FormatTimeDemo mode="format-method" />
<template #source>

```ts
import { setTime } from 'dzs-ui/tools/format-time'

const result = setTime.format(
  { date: '2026-12-25', format: 'yyyy-MM-dd' },
  info => console.log(info.dateInfo, info.date),
)
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| options | 配置对象，也可直接传日期字符串、Date 或时间戳 | 当前时间 |
| options.date | 需要格式化的时间 | 当前时间 |
| options.format | 格式化模板 | `yyyy-MM-dd HH:mm:ss` |
| callback | 接收 `{ dateInfo, date }` 的回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| 返回结果 | `string` | 按指定模板格式化后的日期 | `2026-12-25` |

### callback 回调参数

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| date | `string` | 格式化后的字符串，与返回结果相同 |
| dateInfo | `DateInfo` | 日期的各个组成部分，详见下方 [DateInfo 日期信息](#date-info) |

## setTime.diff 计算时间差

<DemoBlock>
<FormatTimeDemo mode="diff" />
<template #source>

```ts
const result = setTime.diff({
  startDate: '2026-12-25 08:00:00',
  endDate: '2026-12-26 10:30:00',
})
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| startDate | 差值起始时间 | 必填 |
| endDate | 差值结束时间 | 当前时间 |
| callback | 接收差值结果的回调 | — |

### 返回值

返回 `TimeDiffResult` 对象，callback 接收同样的对象。示例为上方两个时间相差 **1 天 2 小时 30 分钟**。

| 名称 | 数据类型 | 中文含义与说明 | 示例 |
| --- | --- | --- | --- |
| allday | `number` | 总天数，四舍五入至 3 位小数 | `1.104` |
| day | `number` | 完整天数，向下取整 | `1` |
| hours | `number` | 扣除完整天数后的小时部分 | `2` |
| allHours | `number` | 总小时数，四舍五入至 3 位小数 | `26.5` |
| minutes | `number` | 扣除完整小时后的分钟部分 | `30` |
| allMinutes | `number` | 总分钟数，四舍五入至 3 位小数 | `1590` |
| seconds | `number` | 扣除完整分钟后的秒部分 | `0` |
| allSeconds | `number` | 总秒数，四舍五入至 3 位小数 | `95400` |
| timeDiff | `number` | 原始毫秒差，等于结束时间减去开始时间 | `95400000` |

结束时间早于开始时间时差值为负；分解字段按余数和向下取整计算，不取绝对值。

## setTime.last 获取前后日期

<DemoBlock>
<FormatTimeDemo mode="last" />
<template #source>

```ts
const result = setTime.last({ date: '2026-12-25', num: 2, type: 'day' })
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| date | 计算前后日期的基准时间 | 当前时间 |
| num | 偏移数量；负数向前，正数向后 | 1 |
| type | 偏移单位 | `day`、`hour`、`week`；默认 `day` |
| format | 日期格式 | day/week 为 `yyyy-MM-dd`，hour 为 `yyyy-MM-dd HH:mm` |
| callback | 接收结果对象的回调 | — |

### 返回值

返回 `TimePositionResult` 对象，callback 接收同样的对象。

| 名称 | 数据类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| previousDate | `string` | 向前偏移的日期；仅 `num < 0` 时有值，否则为空字符串 | 本例为 `''` |
| nextDate | `string` | 向后偏移的日期；仅 `num >= 0` 时有值，否则为空字符串 | `2026-12-27` |
| nowDate | `string` | 基准日期按 format 格式化后的字符串 | `2026-12-25` |
| dateInfo | `DateInfo` | 基准日期的信息，非偏移后的日期；详见 [DateInfo 日期信息](#date-info) | `dateInfo.day` 为 `25` |

## setTime.week 获取星期

<DemoBlock>
<FormatTimeDemo mode="week" />
<template #source>

```ts
const result = setTime.week('2026-12-25')
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| date | 需要判断星期的日期 | 当前时间 |
| callback | 接收 format、date、dateInfo、week 的回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 | 可选值 / 示例 |
| --- | --- | --- | --- |
| 返回结果 | `string` | 日期对应的中文星期字符 | `日`、`一`、`二`、`三`、`四`、`五`、`六`；本例为 `五` |

### callback 回调参数

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| format | `string` | `yyyy-MM-dd` 格式的日期字符串 |
| date | `Date` | 解析后的日期对象 |
| dateInfo | `DateInfo` | 日期组成信息，详见 [DateInfo 日期信息](#date-info) |
| week | `string` | 中文星期字符，与返回结果相同 |

## setTime.day 获取日期序号

<DemoBlock>
<FormatTimeDemo mode="day" />
<template #source>

```ts
const result = setTime.day({ date: '2026-12-25', type: 'year' })
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| date | 需要计算序号的日期 | 当前时间 |
| type | 统计范围 | `year`、`month`、`week`；默认 `year` |
| callback | 接收 format、date、dateInfo、num 的回调 | — |

### 返回值

| type | 数据类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| `year` | `number` | 日期在当年内的序号，从 1 开始 | `359` |
| `month` | `number` | 日期在当月内的日号，范围 1–31 | `25` |
| `week` | `number` | 星期序号，0 为周日，1–6 为周一至周六 | `5` |

### callback 回调参数

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| format | `string` | `yyyy-MM-dd` 格式的日期字符串 |
| date | `Date` | 解析后的日期对象 |
| dateInfo | `DateInfo` | 日期组成信息，详见 [DateInfo 日期信息](#date-info) |
| num | `number` | 指定范围内的日期序号，与返回结果相同 |

## setTime.leapYear 判断闰年

<DemoBlock>
<FormatTimeDemo mode="leap-year" />
<template #source>

```ts
const result = setTime.leapYear('2026-12-25')
```

</template>
</DemoBlock>

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| date | 需要判断的日期，支持日期字符串、Date 或毫秒时间戳；数字按时间戳解析，不直接表示年份 | 当前时间 |
| callback | 接收 format、date、dateInfo、leapYear 的回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 | 可选值 / 示例 |
| --- | --- | --- | --- |
| 返回结果 | `boolean` | 日期所在年份是否为闰年 | `true` 闰年、`false` 平年；2026 年为 `false` |

### callback 回调参数

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| format | `string` | `yyyy-MM-dd` 格式的日期字符串 |
| date | `Date` | 解析后的日期对象 |
| dateInfo | `DateInfo` | 日期组成信息，详见 [DateInfo 日期信息](#date-info) |
| leapYear | `boolean` | 是否为闰年，与返回结果相同 |

## DateInfo 日期信息 {#date-info}

`setTime` 的返回值或回调中出现的 `dateInfo` 均采用以下结构。时间按运行环境的本地时区解析。

| 名称 | 数据类型 | 中文含义与说明 | 示例 |
| --- | --- | --- | --- |
| year | `number` | 公历年份 | `2026` |
| month | `number` | 月份，范围 1–12 | `12` |
| day | `number` | 当月日号，范围 1–31 | `25` |
| hour | `number` | 小时，范围 0–23 | `20` |
| minutes | `number` | 分钟，范围 0–59 | `33` |
| seconds | `number` | 秒，范围 0–59 | `30` |
| time | `number` | 从 Unix 纪元起计算的毫秒时间戳 | `date.getTime()` 的结果 |
| date | `string` | 默认 `yyyy-MM-dd HH:mm:ss` 格式的日期时间 | `2026-12-25 20:33:30` |

## 导入

```ts
import { formatTime, asyncFormatTime, chainFormatTime, setTime } from 'dzs-ui/tools/format-time'
```
