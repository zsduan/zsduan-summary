# ArticleItem 文章卡片

保留文章标题、简介、多图、视频封面、作者、时间、标签、收藏数及自定义插槽。模拟图片使用你提供的地址，图片失败时有独立图标和文字，不显示破图。

## 基础引入

<DemoBlock default-open>
<ClientOnly><ArticleItemDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { DzsArticleItem } from 'dzs-ui/dzs-article-item'
import 'dzs-ui/theme-chalk/dzs-article-item.css'
const item = {
  title: '记录开发中的小发现', desc: '文章简介',
  img: ['https://anran233.com/img/file-1782977721431.png'],
  author: 'zsduan', time: '2026-12-25', tag: ['Vue 3', '组件库'], star: 22,
}
</script>
<template><dzs-article-item :item="item" :num="3" :row="2" /></template>
```

</template>
</DemoBlock>

`item.img` 支持单个图片字符串或数组；组件不会修改传入的 item、图片或标签。设置 `item.href` 后卡片成为链接，未设置时是普通文章容器。

## 图片位置

<DemoBlock>
<ClientOnly><ArticleItemDemo variant="placement" /></ClientOnly>
<template #source>

```vue
<dzs-article-item :item="item" placement="left" />
<!-- top / bottom / left / right 表示图片位置；左右布局只展示首图及剩余数量 -->
```

</template>
</DemoBlock>

## 多图横向滚动

<DemoBlock>
<ClientOnly><ArticleItemDemo variant="scroll" /></ClientOnly>
<template #source>

```vue
<dzs-article-item :item="item" scroll />
```

</template>
</DemoBlock>

普通模式按 `num` 限制图片数量，多余图片在最后一张显示 `+N`。横向滚动模式展示全部图片，不截断数量，各实例独立布局。

## 视频封面

<DemoBlock>
<ClientOnly><ArticleItemDemo variant="video" /></ClientOnly>
<template #source>

```vue
<dzs-article-item :item="{ ...item, isVideo: true }" @click="playVideo" />
```

</template>
</DemoBlock>

视频模式显示首图及播放标识，具体播放行为由业务的点击事件处理。

## 图片加载失败与重试

<DemoBlock>
<ClientOnly><ArticleItemDemo variant="error" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { DzsArticleItemExpose } from 'dzs-ui/dzs-article-item'
const article = ref<DzsArticleItemExpose>()
</script>
<template>
  <dzs-article-item ref="article" :item="item" @image-error="imageFailed" />
  <dzs-button @click="article?.retryImages()">重试加载</dzs-button>
</template>
```

</template>
</DemoBlock>

失败状态保留图片比例和占位，图片地址更新后自动重置。通过 `image-error` 插槽可自定义失败内容，插槽参数为 `{ src, index, retry }`。

## 自定义头部与底部

<DemoBlock>
<ClientOnly><ArticleItemDemo variant="slots" /></ClientOnly>
<template #source>

```vue
<dzs-article-item :item="item" :show-footer="false">
  <template #header>精选文章</template>
  <template #footer><dzs-button text @click.stop="collect">收藏</dzs-button></template>
</dzs-article-item>
```

</template>
</DemoBlock>

## API

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| item | title、desc、img、href、author、time、tag、star、isVideo | `{}` |
| placement | 图片位置：top / bottom / left / right | bottom |
| num | 普通模式最多显示图片数 | 6 |
| scroll | 多图横向滚动 | false |
| row | 简介行数，1–3 | 3 |
| show-footer | 显示默认作者、时间、标签及收藏数 | true |

`tag` 默认最多显示两个。事件：`click(event, item)`、`image-error({ src, index, event })`、`image-load({ src, index, event })`。插槽：`header`、`image`（图片区追加内容）、`footer`、`image-error`。实例方法：`retryImages()`。
