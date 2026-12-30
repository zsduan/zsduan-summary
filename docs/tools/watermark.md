<script setup lang="ts">
import ToolCatalogDemo from '../demos/tool-catalog-demo.vue'
</script>

# watermark 页面水印

在页面上平铺固定水印，可通过 `clearWatermark` 清除。示例使用较深文字、更高透明度和较疏的间距，便于看清水印覆盖效果。

只需给某个容器添加一行文字时，可使用 [v-dzs-watermark 指令](../directives/watermark)。局部水印和页面水印可独立更新、清除。

## 效果展示

<DemoBlock>
<ToolCatalogDemo name="watermark" />
<template #source>

```ts
import watermark, { clearWatermark } from 'dzs-ui/tools/watermark'

watermark({
  watermark_txt: 'dzs-ui · 内部资料',
  watermark_color: '#334155',
  watermark_alpha: 0.38,
  watermark_fontsize: '22px',
  watermark_angle: 24,
})
// 不再需要水印时清理
clearWatermark()
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| watermark_txt | 水印文字；普通文本按纯文本显示 | `text` |
| watermark_x / watermark_y | 水印起始坐标，像素 | 20 / 20 |
| watermark_rows / watermark_cols | 水印行数和列数 | 8 / 12 |
| watermark_x_space / watermark_y_space | 水平和垂直间距，像素 | 100 / 100 |
| watermark_color | 水印颜色 | `#aaa` |
| watermark_alpha | 透明度，范围 0 到 1 | 0.4 |
| watermark_fontsize / watermark_font | 字号和字体 | `15px` / 浏览器默认 |
| watermark_width / watermark_height | 每个水印单元尺寸，像素 | 210 / 80 |
| watermark_angle | 旋转角度 | 15 |
| isHtml | 是否将水印文本作为 HTML 插入 | `true`、`false`；默认 false |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| watermark(options) | `void` | 将水印节点添加到页面 body；再次调用前会清理旧水印 |
| clearWatermark() | `void` | 移除该工具创建的页面水印，保留指令添加的局部水印 |

## 导入

```ts
import watermark, { clearWatermark } from 'dzs-ui/tools/watermark'
```
