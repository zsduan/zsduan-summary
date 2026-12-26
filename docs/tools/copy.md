<script setup lang="ts">
import CopyToolDemo from '../demos/copy-tool-demo.vue'
</script>

# copy 剪贴板

输入框可自行编辑文本和 HTML，点击按钮复制后可粘贴验证。图片示例提供真实图片预览和粘贴区域。

## 交互示例

<DemoBlock>
<CopyToolDemo />
<template #source>

```ts
import copy from 'dzs-ui/tools/copy'
import { withBase } from 'vitepress'

await copy('复制的文本')
await copy({ text: '<h2>hello world</h2>', type: 'html' })
await copy({ text: withBase('/demo/tool-image.svg'), type: 'image' })
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| text | 字符串简写，或配置对象中的复制内容 | 必填 |
| type | 复制内容类型 | `text`、`html`、`image`；默认 `text` |
| success | 复制成功回调，参数含 code 和 msg | — |
| fail | 复制失败回调，参数含 code 和 msg | — |

`image` 类型传图片 URL；复制的图片会转成 PNG 写入剪贴板。图片地址需允许跨域读取。

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| Promise 结果 | `Promise<boolean>` | 成功为 true，失败为 false |

### 回调参数

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| success.code | `200` | 复制成功状态码 |
| success.msg | `string` | 成功说明，值为 `复制成功` |
| fail.code | `500` | 复制失败状态码 |
| fail.msg | `string` | 失败原因，例如浏览器不支持或未获得剪贴板权限 |
