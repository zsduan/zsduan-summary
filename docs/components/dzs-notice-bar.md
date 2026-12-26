# NoticeBar 通知栏

沿用旧文本、图标、滚动、单行／多行、左右插槽和关闭方法，支持 v-model、主题类型与关闭后重新打开。

## 基础引入与滚动

<DemoBlock default-open>
<ClientOnly><NoticeBarDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsNoticeBar } from 'dzs-ui/dzs-notice-bar'
import 'dzs-ui/theme-chalk/dzs-notice-bar.css'
const visible = ref(true)
</script>
<template>
  <dzs-notice-bar v-model="visible" text="系统通知内容" :is-move="true" :speed="8" type="info" />
</template>
```

</template>
</DemoBlock>

## 多行和插槽

<DemoBlock>
<ClientOnly><NoticeBarDemo /></ClientOnly>
<template #source>

```vue
<dzs-notice-bar type="warning" :is-eline="true" text="可以换行显示的通知内容。">
  <template #left-icon>!</template>
  <template #right-icon>×</template>
</dzs-notice-bar>
```

</template>
</DemoBlock>

## API

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| model-value | 显示状态，支持 v-model | true |
| text / speed / is-move | 通知文字、滚动时长、单行滚动 | 示例文字 / 5s / false |
| is-eline | 最多三行 | false |
| icon / img-src | 左侧字形 / 图片 | el-icon-bell / 空 |
| show-icon / show-close-icon | 左侧图标 / 关闭按钮 | true / true |
| close-icon / close-img-src | 关闭字形 / 图片 | × / 空 |
| color / background-color | 文字 / 背景颜色 | 蓝色 / 浅蓝 |
| type | info / success / warning / error 主题 | info |

事件：`noticeClick`、`close`、`update:modelValue`。插槽：`default`、`left-icon`、`right-icon`。实例方法 `closeNoticeBar()`、`open()`。
