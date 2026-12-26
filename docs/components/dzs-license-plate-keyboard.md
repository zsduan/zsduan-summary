<script setup lang="ts">
import LicensePlateDemo from '../demos/license-plate-demo.vue'
</script>

# LicensePlateKeyboard 车牌键盘

省份简称、字母和数字软键盘。桌面端、触摸屏均可使用，弹窗固定在页面底部，带遮罩与 Esc 关闭。

## 基础引入

<DemoBlock default-open>
<ClientOnly><LicensePlateDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsLicensePlateKeyboard } from 'dzs-ui/dzs-license-plate-keyboard'
import 'dzs-ui/theme-chalk/dzs-license-plate-keyboard.css'
const plate = ref('')
const visible = ref(false)
</script>
<template>
  <el-input v-model="plate" readonly @focus="visible = true" />
  <dzs-license-plate-keyboard v-model="plate" v-model:is-show="visible" @change="onKey" @del="onDelete" @complete="onComplete" />
</template>
```

</template>
</DemoBlock>

键盘在输入框获得焦点时打开。第一步只接受省份简称，按“字母”后显示车牌字母和数字；“省份”可返回选择省份。无效位置会禁用；可随时点删除。按 Esc 或点遮罩关闭。通过 `overlay-target` 传入车牌输入区域，遮罩从该区域下边缘开始，只变暗下方页面；不传时不显示背景遮罩。新增 `modelValue`，原 `isShow/change/del/complete` 接口仍兼容。

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `string` | `''` | — |
| is-show | 兼容 v-model:is-show | `boolean` | `false` | — |
| bottom | 底部偏移 | `string` | `'0px'` | — |
| allow-police-o | 允许特殊警用 O 字符 | `boolean` | `false` | — |
| max-length | 最大车牌长度 | `number` | `8` | — |
| overlay-target | 遮罩从该元素底部开始；不传不显示遮罩 | `string \| HTMLElement \| null` | `undefined` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `value: string \| boolean` | `void` |
| update:isShow | 同步对应 v-model | `value: string \| boolean` | `void` |
| change | 内容或状态变化 | `value: string, plateNumber: string` | `void` |
| del | 触发 del 时通知 | `plateNumber: string` | `void` |
| complete | 触发 complete 时通知 | `plateNumber: string` | `void` |
| show | 触发 show 时通知 | 无 | `void` |
| hide | 触发 hide 时通知 | 无 | `void` |

## Slots

无公开插槽。

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `show` | 显示 | 无 | `void` |
| `hide` | 隐藏 | 无 | `void` |
| `toggle` | 切换显示 | 无 | `void` |
| `append` | 追加车牌字符 | `value: string` | `void` |
| `removeLast` | 删除末位 | 无 | `void` |
| `validatePlateNumber` | 验证指定或当前车牌 | `value?: string` | `boolean` |
| `refreshOverlay` | 重新测量遮罩位置 | 无 | `void` |

### 实例状态

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `plateNumber` | `Ref<string>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |

