<script setup lang="ts">
import DirectivesDemo from '../demos/directives-demo.vue'
</script>

# 防抖与节流

`v-dzs-debounce` 在连续事件停止后执行一次；`v-dzs-throttle` 在时间间隔内只执行第一次。

## 示例

<DemoBlock>
<ClientOnly><DirectivesDemo /></ClientOnly>
<template #source>

```vue
<el-input v-dzs-debounce="{ time: 500, callback: saveInput }" />
<dzs-button v-dzs-throttle="{ time: 1000, event: 'click', callback: save }">保存</dzs-button>
```

</template>
</DemoBlock>

两种指令都可接收回调函数，默认间隔 500ms；也可传对象 `{ time, callback, event }`。默认 `input/textarea/select` 监听 `input`，其他元素监听 `click`。`event` 可指定其他 DOM 事件，回调会收到原始事件。

| 指令参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 绑定值 | `number \| (event) => void \| { time?, callback?, event?, type? }` | — | 传数字只设置间隔；传函数作为回调；推荐传配置对象 |
| `time` | `number` | 500ms | 防抖等待时间或节流间隔，负数按 0 处理 |
| `callback` | `(event: Event) => void` | — | 达到触发条件时调用，并接收原始 DOM 事件 |
| `event` | `string` | 输入元素为 `input`，其他元素为 `click` | 监听的 DOM 事件名 |
| `type` | `string` | 同上 | 旧配置别名，优先级低于 `event` |

绑定值变化时会更新指令配置；元素卸载时移除监听器并清除等待中的防抖定时器。

```ts
import { debounceDirective, throttleDirective } from 'dzs-ui/directives'
app.directive('dzs-debounce', debounceDirective)
app.directive('dzs-throttle', throttleDirective)
```
