<script setup lang="ts">
import ProgressDemo from '../demos/progress-demo.vue'
</script>

# Progress 进度条

使用原生 HTML、SVG 和 CSS 绘制，支持直线、圆环和仪表盘。按需导入进度条时无需注册 Element Plus 组件。

## 基础引入

<DemoBlock default-open>
<ClientOnly><ProgressDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { DzsProgress } from 'dzs-ui/dzs-progress'
import 'dzs-ui/theme-chalk/dzs-progress.css'
</script>

<template>
  <dzs-progress :percentage="50" />
  <dzs-progress :percentage="100" status="success" />
  <dzs-progress :percentage="72" status="warning" />
  <dzs-progress :percentage="35" status="exception" />
</template>
```

</template>
</DemoBlock>

## 动态颜色与内置文字

拖动滑块可查看分段色和函数色。字符串数组按长度等分区间，对象数组按 `percentage` 升序匹配，达到分界值时进入下一段。超过最后一个分界值时保持最后一种颜色。

<DemoBlock>
<ClientOnly><ProgressDemo variant="color" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref(68)
const colors = [
  { color: '#e6a23c', percentage: 35 },
  { color: '#409eff', percentage: 75 },
  { color: '#16a085', percentage: 100 },
]
</script>

<template>
  <dzs-progress :percentage="value" :color="colors" :format="n => n + ' MB'" />
  <dzs-progress :percentage="value" :stroke-width="22" text-inside
    :color="n => n >= 80 ? '#16a085' : '#6366f1'" />
  <input v-model.number="value" type="range" min="0" max="100" />
</template>
```

</template>
</DemoBlock>

## 圆环、仪表盘与默认插槽

<DemoBlock>
<ClientOnly><ProgressDemo variant="circle" /></ClientOnly>
<template #source>

```vue
<dzs-progress type="circle" :percentage="value" />
<dzs-progress type="dashboard" :percentage="value" :width="138" :stroke-width="10" :color="colors">
  <template #default="{ percentage }">
    <strong>{{ percentage }}%</strong>
    <small style="display: block">已完成</small>
  </template>
</dzs-progress>
```

</template>
</DemoBlock>

## 不确定进度与流动条纹

`duration` 表示一个动画周期的秒数。启用系统的减少动态效果设置后，循环动画将暂停。

<DemoBlock>
<ClientOnly><ProgressDemo variant="animation" /></ClientOnly>
<template #source>

```vue
<dzs-progress :percentage="40" :duration="3" indeterminate :show-text="false" />
<dzs-progress :percentage="60" striped :stroke-width="14" />
<dzs-progress :percentage="80" striped striped-flow :duration="3" :stroke-width="14" status="success" />
```

</template>
</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| percentage | 必填，进度百分比，限制在 0–100 | `number` | `0` |
| type | 进度条形态 | `'line' \| 'circle' \| 'dashboard'` | `'line'` |
| stroke-width | 线条粗细，单位 px | `number` | `6` |
| text-inside | 将文字放进直线进度条内，建议同时加大线宽 | `boolean` | `false` |
| status | 进度状态 | `'success' \| 'exception' \| 'warning'` | — |
| indeterminate | 启用不确定进度动画 | `boolean` | `false` |
| duration | 不确定进度和条纹动画的周期，单位秒 | `number` | `3` |
| color | 进度颜色，优先于状态颜色 | `string \| ((n: number) => string) \| Array<string \| DzsProgressColor>` | `''` |
| width | 圆环或仪表盘的画布宽度，单位 px | `number` | `126` |
| show-text | 显示文字、状态图标或插槽内容 | `boolean` | `true` |
| stroke-linecap | 圆环或仪表盘的线条端点 | `'butt' \| 'round' \| 'square'` | `'round'` |
| format | 自定义显示文字 | `(percentage: number) => string` | — |
| striped | 直线进度条增加条纹 | `boolean` | `false` |
| striped-flow | 让直线进度条上的条纹流动，自动开启条纹 | `boolean` | `false` |

`DzsProgressColor` 的结构为 `{ color: string, percentage: number }`。可从 `dzs-ui/dzs-progress` 导入该类型和 `DzsProgressProps`。

## Slots

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| default | 自定义内容，优先于 `format` 和状态图标 | `{ percentage: number }` |
