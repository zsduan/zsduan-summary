# Backtop 返回顶部

支持页面和独立容器滚动；滚动超过阈值后显示按钮，点击平滑返回顶部。

## 基础引入与容器滚动

<DemoBlock default-open>
<ClientOnly><BacktopDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsBacktop } from 'dzs-ui/dzs-backtop'
import 'dzs-ui/theme-chalk/dzs-backtop.css'
const box = ref<HTMLElement | null>(null)
</script>
<template>
  <div style="position: relative">
    <div ref="box" style="height: 220px; overflow-y: auto">
      <div v-for="index in 30" :key="index" style="padding: 16px">第 {{ index }} 行</div>
    </div>
    <dzs-backtop :target="box" style="position: absolute" :right="12" :bottom="12" />
  </div>
</template>
```

</template>
</DemoBlock>

省略 `target` 或传 `body/html` 时监听页面滚动，按钮默认固定在视口右下方。旧写法 `target=".el-main"` 继续可用。容器必须有固定高度并设置 `overflow-y: auto`。

## 自定义按钮内容

<DemoBlock>
<ClientOnly><BacktopDemo custom /></ClientOnly>
<template #source>

```vue
<dzs-backtop target=".scroll-container" :visibility-height="100" :duration="400">
  ↑ 顶
</dzs-backtop>
```

</template>
</DemoBlock>

## API

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| target | 滚动容器选择器或 HTMLElement | body |
| visibility-height | 显示按钮的滚动阈值，px | 100 |
| duration | 动画毫秒数，0 表示立即返回 | 400 |
| right / bottom | 定位偏移，数字按 px 处理 | 20 / 20 |

默认插槽替换按钮内容，事件 `click(event)`、`backtop()`。通过 ref 调用 `backToTop()` 可主动返回；容器被 `v-if` 替换后，可调用 `refresh()` 重新绑定。目标切换、卸载时清理监听和动画，滚轮或触摸操作可中断正在执行的动画。目标暂未出现时不会报错。
