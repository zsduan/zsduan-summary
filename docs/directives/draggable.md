<script setup lang="ts">
import DirectiveDraggableDemo from '../demos/directive-draggable-demo.vue'
</script>

# 元素拖拽

`v-dzs-draggable` 按住元素后可使用鼠标、触控笔或手指拖动。示例通过 `.parent` 把移动范围限制在虚线框内。

## 交互示例

<DemoBlock>
<ClientOnly><DirectiveDraggableDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-draggable-demo.vue

</template>
</DemoBlock>

## 用法

默认限制在浏览器视口内。使用 `v-dzs-draggable.parent` 可将边界改为直接父元素。绑定 `false` 时停止拖动并保留当前位置，重新启用后可继续移动。

指令通过 CSS `translate` 移动元素，保留原有的 `transform`。内部按钮、链接和输入控件仍能正常操作。

## 按需注册

```ts
import { draggableDirective } from 'dzs-ui/directives'

app.directive('dzs-draggable', draggableDirective)
```
