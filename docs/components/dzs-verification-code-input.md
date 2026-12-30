<script setup lang="ts">
import VerificationCodeInputDemo from '../demos/verification-code-input-demo.vue'
</script>

# VerificationCodeInput 验证码输入框

默认显示 4 个原生输入框，每输入一位就聚焦下一格。支持整串粘贴、短信验证码自动填充和填满自动验证。示例仅在本地模拟验证和发送，请使用示例码。

## 基础引入

输入 `0428` 体验自动验证。也可以点选已填的一格直接改写，用左右方向键移动，或在空格按退格键删除前一位。

<DemoBlock default-open>
<ClientOnly><VerificationCodeInputDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsVerificationCodeInput } from 'dzs-ui/dzs-verification-code-input'
import 'dzs-ui/theme-chalk/dzs-verification-code-input.css'

const code = ref('')
const status = ref('')
async function verify(value: string) {
  status.value = '正在验证…'
  // 本地演示。接入业务时，在这里请求服务端验证并返回验证结果。
  return value === '0428'
}
</script>

<template>
  <DzsVerificationCodeInput
    v-model="code"
    :verify-fun="verify"
    @change="status = ''"
    @verify-success="status = '验证通过'"
    @verify-error="status = '验证失败，请重试'"
  />
  <p role="status">{{ status }}</p>
</template>
```

</template>
</DemoBlock>

填满后触发 `complete` 并调用 `verify-fun(code)`，修改完整验证码中的任意一位会重新验证。外部回填、调整位数和切换类型不会触发验证。用户修改内容后，组件会忽略上一次验证返回的结果。

## 位数、输入类型和发送倒计时

可切换 1–12 位、输入类型、按钮位置和倒计时时长。按钮默认隐藏，设置 `show-send` 后显示在下方。选择 5 秒可快速体验重发。

<DemoBlock>
<ClientOnly><VerificationCodeInputDemo configurable /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsVerificationCodeInput } from 'dzs-ui/dzs-verification-code-input'
import 'dzs-ui/theme-chalk/dzs-verification-code-input.css'

const code = ref('')
async function send() {
  // 替换为实际的发送接口，失败时返回 false 或抛出异常。
  await new Promise(resolve => setTimeout(resolve, 450))
}
</script>

<template>
  <DzsVerificationCodeInput
    v-model="code"
    :length="6"
    type="alphanumeric"
    autofocus
    show-send
    send-position="right"
    :countdown="30"
    :send-fun="send"
  />
</template>
```

</template>
</DemoBlock>

发送请求期间按钮显示加载状态，成功后才开始倒计时。返回 `false` 或抛出异常时可立即重试。只监听 `send` 事件时，点击后直接开始计时。调整秒数从下一次发送生效。

纯数字模式使用 `type="tel"` 和 `inputmode="numeric"` 提示手机显示数字键盘，保留前导零。部分手机浏览器限制页面加载时弹出键盘，可在点击事件中调用 `focus()`。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 验证码字符串，支持 `v-model` | `string` | `''` |
| length | 位数，取整后限制在 1–12 | `number` | `4` |
| type | 纯数字、英文字母与数字、不限制字符类型 | `'number' \| 'alphanumeric' \| 'text'` | `'number'` |
| autofocus | 挂载或从关闭切换到开启时聚焦首格 | `boolean` | `false` |
| disabled | 禁用输入框和发送按钮 | `boolean` | `false` |
| readonly | 只读，同时禁用发送按钮 | `boolean` | `false` |
| aria-label | 输入框组的辅助访问名称 | `string` | `'验证码'` |
| verify-fun | 填满后调用的验证函数 | `(code: string) => boolean \| void \| Promise<boolean \| void>` | — |
| show-send | 显示发送按钮，使用 `DzsButton` | `boolean` | `false` |
| send-position | 发送按钮位置 | `'bottom' \| 'right'` | `'bottom'` |
| countdown | 发送成功后的倒计时秒数，设为 0 可关闭 | `number` | `60` |
| send-fun | 点击发送按钮时调用的函数 | `() => boolean \| void \| Promise<boolean \| void>` | — |

## Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| update:modelValue | 同步已填写的字符 | `code: string` |
| change | 用户编辑或调用 `clear()` 后内容变化 | `code: string` |
| complete | 用户填满全部格子 | `code: string` |
| verify-success | 验证函数正常完成且未返回 `false` | `code: string` |
| verify-error | 验证失败 | `false` 或抛出的异常 |
| send | 点击可用的发送按钮 | 无 |
| send-error | 发送失败 | `false` 或抛出的异常 |

## 实例方法

| 方法 | 说明 |
| --- | --- |
| `focus(index?: number)` | 聚焦指定格，索引从 0 开始，默认聚焦首格 |
| `blur()` | 移除焦点 |
| `clear()` | 清空验证码并同步模型 |
