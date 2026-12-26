<script setup lang="ts">
import ToolsDemo from '../demos/tools-demo.vue'
</script>

# debounce 防抖

在连续调用结束后执行最后一次调用，适合搜索输入、草稿保存等场景。

## 基础引入

```ts
import { debounce } from 'dzs-ui/tools/debounce'
```

## 用法

<DemoBlock>
<ToolsDemo name="debounce" />
<template #source>

```ts
import { debounce } from 'dzs-ui/tools/debounce'

const save = debounce((content: string) => console.log(content), 400, {
  leading: false,
  trailing: true,
  maxWait: 1200,
})
save('hello')
save.pending() // 是否有待处理的计时器
save.flush()   // 立即执行待执行的尾部调用
save.cancel()  // 取消计时器和待执行的参数
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| fn | 待执行函数，保留参数、返回值类型和 this | — |
| wait | 静默等待毫秒数；负数按 0 处理 | 0 |
| options.leading | 首次调用立即执行 | false |
| options.trailing | 等待结束后执行末次调用 | true |
| options.maxWait | 连续调用时的最长等待时间，不小于 wait | — |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| debounce(fn, wait, options) | `Debounced<F>` | 带以下控制方法的防抖函数；`F` 表示原函数类型 |
| 返回函数(...args) | `ReturnType<F> \| undefined` | 最近一次实际执行的返回值；尚未执行时为 `undefined`，不会等待延迟执行完成 |
| cancel() | `void` | 取消计时器和待执行参数，无返回值 |
| flush() | `ReturnType<F> \| undefined` | 立即执行待处理的尾部调用并返回结果；无待处理调用时返回最近结果，尚未执行时为 `undefined` |
| pending() | `boolean` | 是否存在计时器：`true` 存在、`false` 不存在，不表示原函数的异步任务是否完成 |

首尾都开启时，单次调用只执行一次。`cancel()` 不清除最近一次已执行的返回结果。

组件卸载时调用 `cancel()` 清理等待中的任务。
