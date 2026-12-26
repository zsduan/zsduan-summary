<script setup lang="ts">
import GuidToolDemo from '../demos/guid-tool-demo.vue'
</script>

# guid 标识符

`guid()` 按原工具的日期、时间和随机数算法生成带连字符的 GUID 字符串。实现不依赖 `window`、`crypto.randomUUID()` 等浏览器 API，可以在 Node.js 中调用。

## 效果展示

<DemoBlock>
<GuidToolDemo />
<template #source>

```ts
import { guid } from 'dzs-ui/tools/guid'

const id = guid()
console.log(id) // 36 位 GUID 字符串
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| 无 | 不需要传入参数 | — |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| GUID | `string` | 带连字符的 GUID 字符串 |
