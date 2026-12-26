<script setup lang="ts">
import NoticeBarDemo from '../demos/notice-bar-demo.vue'
</script>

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

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `boolean` | `undefined` | — |
| text | 显示文字 | `string` | `'我是一段提示文字'` | — |
| icon | 左侧图标 | `string` | `'el-icon-bell'` | — |
| img-src | 左侧图片地址 | `string` | `''` | — |
| close-icon | 关闭图标 | `string` | `'el-icon-close'` | — |
| close-img-src | 关闭图片地址 | `string` | `''` | — |
| speed | 滚动一轮时长；数字单位为秒，字符串为 CSS 时长 | `number \| string` | `5` | — |
| is-move | 启用单行滚动 | `boolean` | `false` | — |
| is-eline | 多行展示，最多三行 | `boolean` | `false` | — |
| show-icon | 显示左图标 | `boolean` | `true` | — |
| show-close-icon | 显示关闭按钮 | `boolean` | `true` | — |
| color | 文字颜色 | `string` | `'#409eff'` | — |
| background-color | 背景颜色 | `string` | `'rgba(64, 158, 255, 0.12)'` | — |
| type | 组件语义类型 | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | `'info' \| 'success' \| 'warning' \| 'error'` |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

未传 `model-value` 时初始显示。`type` 提供主题语义，`color` 和 `background-color` 可覆盖颜色。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `visible: boolean` | `void` |
| close | 关闭时触发 | 无 | `void` |
| noticeClick | 点击通知内容 | 无 | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `left-icon` | 自定义 left-icon 区域 | 无 | VNode 内容 |
| `default` | 默认内容 | 无 | VNode 内容 |
| `right-icon` | 自定义 right-icon 区域 | 无 | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `closeNoticeBar` | 关闭通知 | 无 | `void` |
| `open` | 打开 | 无 | `void` |

