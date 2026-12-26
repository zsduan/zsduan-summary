<script setup lang="ts">
import BacktopDemo from '../demos/backtop-demo.vue'
</script>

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

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| target | 滚动容器选择器或元素 | `string \| HTMLElement \| null` | `'body'` | — |
| visibility-height | 超过此滚动距离显示，单位 px | `number` | `100` | — |
| duration | 返回顶部动画时长，单位 ms | `number` | `400` | — |
| right | 右侧偏移；数字按 px 处理 | `number \| string` | `20` | — |
| bottom | 底部偏移 | `number \| string` | `20` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| click | 触发 click 时通知 | `eventValue: MouseEvent` | `void` |
| backtop | 触发 backtop 时通知 | 无 | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `default` | 默认内容 | 无 | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `backToTop` | 返回顶部 | 无 | `void` |
| `refresh` | 刷新或开始刷新；布尔返回值表示是否成功启动 | 无 | `void` |

