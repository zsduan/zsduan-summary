<script setup lang="ts">
import DirectivePreventReClickDemo from '../demos/directive-prevent-re-click-demo.vue'
</script>

# 防重复点击

`v-prevent-re-click` 首次点击立即执行操作，并临时禁用按钮。示例中的提交按钮会在 2 秒后恢复。

## 交互示例

<DemoBlock>
<ClientOnly><DirectivePreventReClickDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-prevent-re-click-demo.vue

</template>
</DemoBlock>

## 用法

绑定值为禁用时长，单位为毫秒。省略或传入非正数时使用默认值 `1000`。支持原生按钮和 `dzs-button`，每个按钮独立计时。

如果提交请求尚未结束，可以同时绑定 `:disabled="submitting"`，计时结束后仍会保留业务禁用状态。

## 按需注册

```ts
import { preventReClickDirective } from 'dzs-ui/directives'

app.directive('prevent-re-click', preventReClickDirective)
```
