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

返回值：`string`，格式化后的日期字符串。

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

返回值：`Promise<string>`，resolve 的值为格式化后的字符串。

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
| format(pattern) | 设置格式模板并返回链式对象 | — |
| time | 读取 `.format()` 生成的格式化字符串 | 空字符串 |

返回值：调用 `format(pattern)` 返回链式对象；读取 `time` 属性得到 `string`。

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

返回值：`string`。回调参数 `date` 为 `string`，`dateInfo` 为对象，包含 year、month、day、hour、minutes、seconds、time 和 date。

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

返回值：`TimeDiffResult` 对象。`allday`、`allHours`、`allMinutes`、`allSeconds` 为 `number` 总量；`day`、`hours`、`minutes`、`seconds`、`timeDiff` 也为 `number`，分别表示分解后的单位和毫秒差。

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

返回值：`TimePositionResult` 对象。`previousDate`、`nextDate`、`nowDate` 为 `string`，`dateInfo` 为 `DateInfo` 对象；num 为负数时填写 previousDate，否则填写 nextDate。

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

返回值：`string`，星期中文字符：日、一、二、三、四、五、六。回调参数中的 `date` 为 `Date`，`format` 和 `week` 为 `string`，`dateInfo` 为 `DateInfo` 对象。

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

返回值：`number`，日期在指定范围内的序号；week 范围返回星期序号，周日为 0。回调参数中的 `date` 为 `Date`，`format` 为 `string`，`dateInfo` 为 `DateInfo`，`num` 为 `number`。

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
| date | 需要判断的日期或年份 | 当前时间 |
| callback | 接收 format、date、dateInfo、leapYear 的回调 | — |

返回值：`boolean`，表示该日期所在年份是否为闰年。回调参数中的 `date` 为 `Date`，`format` 为 `string`，`dateInfo` 为 `DateInfo`，`leapYear` 为 `boolean`。

## 导入

```ts
import { formatTime, asyncFormatTime, chainFormatTime, setTime } from 'dzs-ui/tools/format-time'
```
