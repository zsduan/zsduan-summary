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

返回带 `cancel()`、`flush()`、`pending()` 的函数。首尾均开启时保留最后一次参数，单次调用不会额外执行一次尾部调用。`leading` 与 `trailing` 同时为 `false` 时不执行。

组件卸载时调用 `cancel()` 清理等待中的任务。
