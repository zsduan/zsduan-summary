<script setup lang="ts">
import ToolCatalogDemo from '../demos/tool-catalog-demo.vue'
</script>

# formatHtmlImages HTML 图片处理

为 HTML 字符串中的图片添加自适应宽度和高度样式，也可以给相对图片地址添加 CDN 前缀。下方使用本地 SVG 静态资源展示原图和处理后效果。

## 效果展示

<DemoBlock>
<ToolCatalogDemo name="format-html-images" />
<template #source>

```ts
import { withBase } from 'vitepress'
import { formatHtmlImages } from 'dzs-ui/tools/format-html-images'

const imageUrl = withBase('/demo/tool-image.svg')
const originalHtml = `<img src="${imageUrl}" width="1300" alt="示例图">`
const result = formatHtmlImages({ html: originalHtml })
// <img src="部署子路径/demo/tool-image.svg" width="1300" alt="示例图" style="max-width:100%; height:auto">
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| html | 输入的 HTML 字符串 | 必填 |
| imageBaseUrl | 相对图片地址的基础 URL | 空字符串 |
| maxWidth | 图片最大宽度样式 | `100%` |
| success | 处理成功后的回调，参数为处理后的 HTML | — |
| fail | 处理失败后的回调 | — |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| 返回结果 | `string` | 已添加图片样式和 URL 前缀的 HTML 字符串 |

此工具只处理图片标签，不会过滤不可信 HTML。渲染用户提交内容前，应使用可信的 HTML 清理方案。

## 导入

```ts
import { formatHtmlImages } from 'dzs-ui/tools/format-html-images'
```
