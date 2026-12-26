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

返回带 `cancel()`、`flush()`、`pending()` 的函数。调用返回最近一次执行结果，尚未执行时为 `undefined`。首尾都开启时，单次调用只执行一次。

组件卸载时调用 `cancel()` 清理等待中的任务。
