<script setup lang="ts">
import IpInputDemo from '../demos/ip-input-demo.vue'
</script>

# IpInput IP 地址输入

四段式 IPv4 输入，兼容原 `value` / `update:value` / `input`，增加默认 v-model。修复清空变成 0、全局按键干扰、焦点切换和完整地址粘贴等问题。

## 基础引入

<DemoBlock default-open>
<ClientOnly><IpInputDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsIpInput } from 'dzs-ui/dzs-ip-input'
import 'dzs-ui/theme-chalk/dzs-ip-input.css'
const ip = ref('192.168.1.1')
</script>
<template><dzs-ip-input v-model="ip" /></template>
```

</template>
</DemoBlock>

每段限制为 0–255，允许单独清空；全部清空时值为 `''`，部分填写时保留位置，例如 `192..1.`。模型外部回填始终保持四段结构，不会触发重复输入事件。

键盘操作：输入三位数字且光标在末尾时跳到下一段；按 `.` 跳段；空段按 Backspace 返回上一段；左右方向键在段边界移动。修改中间数字不会强制跳走。按键仅作用于当前组件，不干扰页面其他输入框。

粘贴完整 IPv4 会填入四段，只接受四个 0–255 的整数段；无效地址不覆盖原值，并触发 `invalid(text)`。合法数值的前导零会规范化，例如 `001.002.003.004` → `1.2.3.4`。

## 禁用与只读

<DemoBlock>
<ClientOnly><IpInputDemo variant="state" /></ClientOnly>
<template #source>

```vue
<dzs-ip-input v-model:value="ip" disabled />
<dzs-ip-input v-model="ip" readonly size="small" />
```

</template>
</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `string` | `undefined` | — |
| value | 兼容 v-model:value | `string` | `undefined` | — |
| disabled | 禁用组件 | `boolean` | `false` | — |
| readonly | 只读状态 | `boolean` | `false` | — |
| size | 显示尺寸 | `'' \| 'small' \| 'default' \| 'large'` | `''` | `'' \| 'small' \| 'default' \| 'large'` |
| placeholder | 输入占位文字 | `string` | `''` | — |
| aria-label | 辅助访问名称 | `string` | `'IPv4 地址'` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

未传模型时使用空字符串；未设置 size 时跟随全局 Element Plus 配置。`invalid` 仅表示粘贴了无效完整地址，不覆盖当前值。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `value: string` | `void` |
| update:value | 同步对应 v-model | `value: string` | `void` |
| input | 触发 input 时通知 | `value: string` | `void` |
| change | 内容或状态变化 | `value: string` | `void` |
| invalid | 粘贴了无效 IPv4 | `value: string` | `void` |

## Slots

无公开插槽。

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `focus` | 聚焦 | `index?: number` | `void` |
| `blur` | 移除焦点 | 无 | `void` |
| `clear` | 清空输入 | 无 | `void` |
| `validate` | 验证四段 IPv4 是否完整有效 | 无 | `boolean` |

