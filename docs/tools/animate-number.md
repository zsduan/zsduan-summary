<script setup lang="ts">
import AnimateNumberToolDemo from '../demos/animate-number-tool-demo.vue'
</script>

# animateNumber 数字滚动

进入页面后自动从 0 滚动到示例数字。滚动完成后可反复点击按钮重播，组件卸载时会取消当前动画。

## 交互示例

<DemoBlock>
<AnimateNumberToolDemo />
<template #source>

```ts
import animateNumber from 'dzs-ui/tools/animate-number'

const cancel = animateNumber({
  element: document.querySelector('#count')!,
  start: 0,
  end: 2026,
  duration: 1400,
  success: () => console.log('动画完成'),
})
// 需要提前停止时调用 cancel()
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| end | 动画目标数值 | 必填 |
| element | 目标 HTMLElement | 与 id 二选一 |
| id | 目标元素的 DOM id（不包含 #） | 与 element 二选一 |
| start | 起始数值 | 读取目标元素当前文本，无法解析时为 0 |
| duration | 动画时长，毫秒 | 1000 |
| success | 动画完成回调 | — |
| fail | 找不到目标元素时的错误回调 | — |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| cancel | `() => void` | 取消当前动画帧 |
