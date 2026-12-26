<script setup lang="ts">
import DirectiveExpandDemo from '../demos/directive-expand-demo.vue'
</script>

# 自动展开高度

`v-dzs-auto-expand` 接收布尔值，收起时将高度、上下内边距、边框和外边距收至零；展开时按内容高度恢复。内容变化时会重新计算，组件卸载时恢复原始内联样式。

## 基础引入

```ts
import { autoExpandDirective } from 'dzs-ui/directives'
app.directive('dzs-auto-expand', autoExpandDirective)
```

## 交互示例

<DemoBlock>
<ClientOnly><DirectiveExpandDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const expanded = ref(false)
</script>
<template>
<dzs-button @click="expanded = !expanded">切换</dzs-button>
<div v-dzs-auto-expand="expanded">这里可以放随状态展开和收起的内容。</div>
</template>
```

</template>
</DemoBlock>

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 绑定值 | `boolean` | `false` | `true` 按内容高度展开；`false` 将高度、上下 padding、边框和上下 margin 收至 0 |
| 内容变化 | — | — | 展开状态下更新内容时重新计算高度 |
| 动画 | — | 300ms | 默认对高度、padding、边框和 margin 做过渡；元素已有 transition 时沿用原值 |

卸载元素时恢复指令保存的原始内联样式。

