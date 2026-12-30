<script setup lang="ts">
import DirectiveResizeDemo from '../demos/directive-resize-demo.vue'
</script>

# 元素尺寸变化

给 `v-dzs-resize` 传入一个回调函数。浏览器通过 `ResizeObserver` 在首次测量和元素内容区尺寸变化时调用它。拖动滑块即可查看测量结果。

## 交互示例

<DemoBlock>
<ClientOnly><DirectiveResizeDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-resize-demo.vue

</template>
</DemoBlock>

## 回调参数

回调类型为 `DzsResizeHandler`，接收一个 `DzsResizeInfo` 对象。两种类型都可以从 `dzs-ui/directives` 导入。

| 属性 | 类型 | 含义 |
| --- | --- | --- |
| `el` | `HTMLElement` | 被观察的原生元素 |
| `contentRect` | `DOMRectReadOnly` | 浏览器返回的内容区矩形 |
| `width`、`height` | `number` | 内容区宽高，单位为像素 |
| `clientWidth`、`clientHeight` | `number` | 包含内边距的可视宽高 |
| `offsetWidth`、`offsetHeight` | `number` | 包含内边距和边框的布局宽高 |
| `scrollWidth`、`scrollHeight` | `number` | 包括溢出内容在内的可滚动宽高 |

元素卸载时自动停止观察。尽量避免在回调中反复修改被观察元素自身的宽高。

## 按需注册

```ts
import { resizeDirective } from 'dzs-ui/directives'

app.directive('dzs-resize', resizeDirective)
```
