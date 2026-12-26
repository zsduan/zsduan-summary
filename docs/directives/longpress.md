<script setup lang="ts">
import DirectiveLongpressDemo from '../demos/directive-longpress-demo.vue'
</script>

# 长按

`v-longpress` 使用 Pointer Events 统一处理鼠标和触屏。按住达到指定时间后执行回调；松开、移出元素、指针取消或移动超过 10px 时取消。

## 基础引入

```ts
import { longpressDirective } from 'dzs-ui/directives'
app.directive('longpress', longpressDirective)
```

## 交互示例

<DemoBlock>
<ClientOnly><DirectiveLongpressDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const count = ref(0)
function openActions() { count.value++ }
</script>
<template>
  <dzs-button v-longpress:650="openActions">按住 650ms</dzs-button>
  <span>触发次数：{{ count }}</span>
</template>
```

</template>
</DemoBlock>

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 指令参数（冒号后） | 数字毫秒 | 550 | `v-longpress:650` 表示按住 650ms 后触发；0 按默认 550ms 处理 |
| 绑定值 | `(event: PointerEvent) => void` | — | 长按成功后的回调，收到触发时的 PointerEvent |
| 移动取消阈值 | 固定 10px | 10px | 横向或纵向移动超过阈值就取消本次长按 |
| 取消条件 | — | — | 松开、指针取消、离开元素或超过移动阈值 |

插件全局注册 `v-longpress`，回调和时长变化后会更新配置；卸载时清理事件监听和定时器。
