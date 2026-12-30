<script setup lang="ts">
import DirectiveFocusDemo from '../demos/directive-focus-demo.vue'
</script>

# 自动聚焦

`v-dzs-focus` 在输入框挂载后自动聚焦。点击「重命名」后可以直接输入新名称，按回车键完成编辑。

## 交互示例

<DemoBlock>
<ClientOnly><DirectiveFocusDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-focus-demo.vue

</template>
</DemoBlock>

## 用法

不传值时默认启用。绑定布尔值时，`false` 跳过聚焦，从 `false` 切换到 `true` 时再次聚焦。其他数据更新不会抢走焦点。

可直接用于原生输入框和 `el-input`。

## 按需注册

```ts
import { focusDirective } from 'dzs-ui/directives'

app.directive('dzs-focus', focusDirective)
```
