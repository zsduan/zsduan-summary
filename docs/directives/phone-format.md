<script setup lang="ts">
import DirectivePhoneFormatDemo from '../demos/directive-phone-format-demo.vue'
import DirectivePhoneFormatVerifyDemo from '../demos/directive-phone-format-verify-demo.vue'
</script>

# 手机号格式化

`v-phone-format` 会在输入或粘贴时自动分组。支持原生 `input` 和 `el-input`，请使用 `type="tel"` 或 `type="text"`。

## 基础用法

只传 `callback` 时，每次输入都会收到去掉分隔符的原始数字，无需等号码输完。试着逐位输入 `13812`，输入最后一位时，回调收到 `13812`，此时 `v-model` 已同步为 `138-12`。

<DemoBlock>
<ClientOnly><DirectivePhoneFormatDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-phone-format-demo.vue

</template>
</DemoBlock>

只需要格式化显示时，可以直接使用 `v-phone-format`，无需传参。无参时按号码类型限制最大位数，例如手机号最多保留 11 位。

## 自动校验

传入 `verify: true`，指令会校验手机号、带区号的座机和 400 号码。校验通过时回调收到纯数字字符串，输入不完整、格式有误或清空时收到 `''`。试着粘贴下表中的号码，再逐位删除，观察回调值的变化。

<DemoBlock>
<ClientOnly><DirectivePhoneFormatVerifyDemo /></ClientOnly>
<template #source>

<<< ../demos/directive-phone-format-verify-demo.vue

</template>
</DemoBlock>

| 类型 | 格式规则 | 输入及通过校验后的回调值 | 显示值 |
| --- | --- | --- | --- |
| 手机 | 以 `13` 至 `19` 开头，共 11 位 | `13812345678` | `138-1234-5678` |
| 座机 | 3 或 4 位区号，加 7 或 8 位本地号码 | `01012563251` | `010-12563251` |
| 400 号码 | 以 `400` 开头，共 10 位 | `4001234567` | `400-123-4567` |

## 参数

对象参数类型为 `DzsPhoneFormatOptions`。传入对象时保留全部数字，超长号码也会完整参与校验。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `callback` | `(digits: string) => void` | — | 用户输入时触发，保留号码开头的 `0`。外部更新 `v-model` 不触发回调 |
| `verify` | `boolean` | `false` | 仅传 `true` 时校验。非空号码格式有误时，原生表单也会阻止提交。必填请另加 `required` |

## 按需注册

```ts
import { phoneFormatDirective } from 'dzs-ui/directives'

app.directive('phone-format', phoneFormatDirective)
```
