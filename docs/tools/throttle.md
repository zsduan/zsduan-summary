<script setup lang="ts">
import ToolsDemo from '../demos/tools-demo.vue'
</script>

# throttle 节流

控制执行频率，适合滚动监听、窗口尺寸变化等连续事件。

## 基础引入

```ts
import { throttle } from 'dzs-ui/tools/throttle'
```

## 用法

<DemoBlock>
<ToolsDemo name="throttle" />
<template #source>

```ts
import { throttle } from 'dzs-ui/tools/throttle'

const report = throttle((position: number) => console.log(position), 1000, {
  leading: true,
  trailing: true,
})
report(120)
report.pending()
report.flush()
report.cancel()
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| fn | 待执行函数，保留参数、返回值类型和 this | — |
| wait | 时间窗口毫秒数 | 0 |
| options.leading | 窗口开始时执行 | true |
| options.trailing | 窗口结束时执行末次调用 | true |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| throttle(fn, wait, options) | `Debounced<F>` | 带以下控制方法的节流函数；`F` 表示原函数类型 |
| 返回函数(...args) | `ReturnType<F> \| undefined` | 最近一次实际执行的返回值；尚未执行时为 `undefined`，不会等待延迟执行完成 |
| cancel() | `void` | 取消计时器和待执行参数，无返回值 |
| flush() | `ReturnType<F> \| undefined` | 立即执行待处理的尾部调用并返回结果；无待处理调用时返回最近结果，尚未执行时为 `undefined` |
| pending() | `boolean` | 是否存在计时器：`true` 存在、`false` 不存在，不表示原函数的异步任务是否完成 |

首尾均开启时保留最后一次参数，单次调用不会额外执行一次尾部调用。`leading` 与 `trailing` 同时为 `false` 时不执行，调用和 `flush()` 均返回 `undefined`，`pending()` 为 `false`。`cancel()` 不清除最近一次已执行的返回结果。

组件卸载时调用 `cancel()` 清理等待中的任务。
