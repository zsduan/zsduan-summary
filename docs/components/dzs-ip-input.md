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

## API

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| model-value / value | IPv4 字符串，默认模型优先 | `''` |
| disabled / readonly | 禁用 / 只读 | false |
| size | small / default / large | 跟随 Element Plus |
| placeholder | 各段占位文字 | `''` |
| aria-label | 输入组的可访问名称 | IPv4 地址 |

用户修改时触发 `update:modelValue`、`update:value`、`input`、`change`，各一次。`invalid` 表示粘贴无效。实例方法：`focus(index = 0)`、`blur()`、`clear()`、`validate(): boolean`。`validate` 仅在四段完整合法时返回 true。
