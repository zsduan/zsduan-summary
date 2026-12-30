<script setup lang="ts">
import DirectiveWatermarkDemo from '../demos/directive-watermark-demo.vue'
</script>

# 单行文本水印

`v-dzs-watermark` 在指定容器内平铺一行纯文本。修改文字可以实时预览，清空输入框即可移除水印。

## 交互示例

<DemoBlock>
<ClientOnly><DirectiveWatermarkDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-watermark-demo.vue

</template>
</DemoBlock>

## 用法

只接受字符串。换行会合并为空格，HTML 标签按原样显示。不同容器的水印可以独立设置和清除。

::: tip 更多设置
需要页面级水印、自定义颜色、角度、间距或富文本时，请使用 [watermark 页面水印工具](../tools/watermark)。
:::

## 按需注册

```ts
import { watermarkDirective } from 'dzs-ui/directives'

app.directive('dzs-watermark', watermarkDirective)
```
