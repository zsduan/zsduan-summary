<script setup lang="ts">
import ArticleItemDemo from '../demos/article-item-demo.vue'
</script>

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

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| item | 文章数据，字段见上方示例 | `DzsArticleInfo` | `{}` | — |
| placement | 文章图片位置 | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | `'top' \| 'bottom' \| 'left' \| 'right'` |
| num | 最多展示图片数 | `number` | `6` | — |
| scroll | 图片横向滚动 | `boolean` | `false` | — |
| row | 简介最多行数 | `number` | `3` | — |
| show-footer | 显示底部区域 | `boolean` | `true` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| click | 触发 click 时通知 | `value: MouseEvent, item: DzsArticleInfo` | `void` |
| image-error | 图片加载失败 | `value: DzsArticleImageEvent` | `void` |
| image-load | 图片加载成功 | `value: DzsArticleImageEvent` | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `header` | 自定义 header 区域 | `{ item: DzsArticleInfo }` | VNode 内容 |
| `image-error` | 自定义 image-error 区域 | `{ src: string, index: number, retry: () => void }` | VNode 内容 |
| `image` | 自定义 image 区域 | `{ item: DzsArticleInfo }` | VNode 内容 |
| `footer` | 自定义 footer 区域 | `{ item: DzsArticleInfo }` | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `retryImages` | 重试失败图片 | 无 | `void` |

