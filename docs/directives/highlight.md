<script setup lang="ts">
import DirectiveHighlightDemo from '../demos/directive-highlight-demo.vue'
import DirectiveHighlightColorDemo from '../demos/directive-highlight-color-demo.vue'
</script>

# 关键词高亮

`v-highlight` 会高亮显示文本中每处匹配的关键词，清空关键词后恢复原文。

## 基础用法

直接传入关键词，使用浏览器的 `<mark>` 默认背景色。试试输入 `vue` 或 `a+b`。匹配时忽略大小写，`+`、`.`、`[` 等符号按普通字符处理。

<DemoBlock>
<ClientOnly><DirectiveHighlightDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-highlight-demo.vue

</template>
</DemoBlock>

## 自动改变背景色

给 `background` 绑定响应式颜色，关键词的高亮背景会随颜色自动更新。示例每 2 秒切换一次颜色。点击「暂停换色」可保留当前颜色，点击色块手动选择颜色也会暂停轮换。

<DemoBlock>
<ClientOnly><DirectiveHighlightColorDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-highlight-color-demo.vue

</template>
</DemoBlock>

## 参数

对象形式的参数类型为 `DzsHighlightOptions`。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `title` | `string` | 要高亮的关键词，清空后恢复原文 |
| `background` | `string` | 可选，支持 CSS 颜色值，省略时使用默认高亮色 |

## 按需注册

```ts
import { highlightDirective } from 'dzs-ui/directives'

app.directive('highlight', highlightDirective)
```
