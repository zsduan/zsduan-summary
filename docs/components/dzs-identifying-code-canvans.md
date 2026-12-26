<script setup lang="ts">
import IdentifyingCodeDemo from '../demos/identifying-code-demo.vue'
</script>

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

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `string` | `undefined` | — |
| value | 兼容 v-model:value | `string` | `undefined` | — |
| code-arr | 可选验证码字符 | `Array<string \| number>` | `[]` | — |
| uppercase | 使用大写字母 | `boolean` | `false` | — |
| case-sensitive | 比较时区分大小写 | `boolean` | `false` | — |
| length | 验证码字符数量 | `number` | `4` | — |
| width | 宽度；数字按 px 处理 | `number` | `120` | — |
| height | 高度；数字按 px 处理 | `number` | `44` | — |
| disabled | 禁用组件 | `boolean` | `false` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `code: string` | `void` |
| update:value | 同步对应 v-model | `code: string` | `void` |
| change | 内容或状态变化 | `code: string` | `void` |

## Slots

无公开插槽。

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `generateCode` | 生成并返回新验证码 | 无 | `string` |
| `getCode` | 获取当前验证码 | 无 | `string` |
| `compare` | 比较输入与当前验证码 | `value: string` | `boolean` |

### 实例状态

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `canvasRef` | `Ref<HTMLCanvasElement \| undefined>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |

