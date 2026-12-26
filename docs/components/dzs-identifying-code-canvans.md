# IdentifyingCode 图形验证码

保留原名称 `dzs-identifying-code-canvans`，支持默认 v-model、旧版 v-model:value、自定义字符、大写和手动刷新。

## 基础引入

<DemoBlock default-open>
<ClientOnly><IdentifyingCodeDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsIdentifyingCodeCanvans } from 'dzs-ui/dzs-identifying-code-canvans'
import 'dzs-ui/theme-chalk/dzs-identifying-code-canvans.css'
const code = ref('')
</script>
<template><dzs-identifying-code-canvans v-model="code" uppercase :width="140" :height="48" /></template>
```

</template>
</DemoBlock>

点击图片刷新；绘制的大写字符与返回值一致。多个实例使用各自 Canvas 引用，不依赖固定 ID。尺寸按像素设置，并适配高分屏。

## 内置比较与大小写设置

<DemoBlock>
<ClientOnly><IdentifyingCodeDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { DzsIdentifyingCodeCanvans, DzsButton } from 'dzs-ui'
import type { DzsIdentifyingCodeCanvansExpose } from 'dzs-ui'
const captcha = ref<DzsIdentifyingCodeCanvansExpose>()
const input = ref('')
const caseSensitive = ref(false)
const result = ref('')
function check() {
  result.value = captcha.value?.compare(input.value) ? '验证成功' : '验证失败'
}
watch(caseSensitive, async () => {
  await nextTick() // 等待新的比较规则传入组件
  if (input.value) check()
  else result.value = ''
})
</script>
<template>
  <dzs-identifying-code-canvans ref="captcha" :case-sensitive="caseSensitive" />
  <input v-model="input" placeholder="请输入验证码" />
  <label><input v-model="caseSensitive" type="checkbox" />区分大小写</label>
  <dzs-button @click="check">比较</dzs-button>
  <span>{{ result }}</span>
</template>
```

</template>
</DemoBlock>

`compare(input)` 返回 boolean，默认不区分大小写；例如图片为 `Ab12`，输入 `aB12` 也返回 true。设置 `case-sensitive` 后必须完全一致。空输入返回 false，比较不会刷新验证码或触发模型更新；刷新后自动使用最新验证码进行比较。

`uppercase` 控制生成时是否转大写，`case-sensitive` 只控制比较规则，两者独立。比较保留输入中的空格，不自动删除字符。

示例切换大小写开关后会立即重新比较当前输入，不沿用切换前的验证结果，也不会改变图片中的验证码。

## 自定义字符与手动刷新

<DemoBlock>
<ClientOnly><IdentifyingCodeDemo custom /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { DzsIdentifyingCodeCanvansExpose } from 'dzs-ui/dzs-identifying-code-canvans'
const captcha = ref<DzsIdentifyingCodeCanvansExpose>()
const code = ref('')
</script>
<template>
  <dzs-identifying-code-canvans ref="captcha" v-model:value="code" :code-arr="['技', '术', '部', '好']" />
  <dzs-button @click="captcha?.generateCode()">刷新</dzs-button>
</template>
```

</template>
</DemoBlock>

自定义字符数量不受原来“必须大于 4 个”的限制，可以重复抽取。外部传入非空模型会绘制该值，空模型在初始化时自动生成。

## API

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| model-value / value | 当前验证码，支持两种 v-model | 自动生成 |
| code-arr | 自定义字符池，字符串或数字数组 | 内置字母数字 |
| uppercase | 生成字符转为大写 | false |
| case-sensitive | 比较时是否区分大小写 | false |
| length | 生成字符数，1–12 | 4 |
| width / height | 显示尺寸，px | 120 / 44 |
| disabled | 禁用点击刷新 | false |

事件 `change(code)`、`update:modelValue`、`update:value`。实例方法 `generateCode(): string`、`getCode(): string`、`compare(value: string): boolean`；`canvasRef` 为画布引用。Canvas 不可用时显示文本。此组件用于前端展示与交互，服务端验证需要由业务后端完成。
