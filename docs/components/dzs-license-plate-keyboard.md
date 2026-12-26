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

## Props、事件与方法

| 名称 | 说明 | 默认值 |
| --- | --- | --- |
| model-value | 当前车牌，支持 v-model | 空 |
| is-show | 显示状态，支持 `v-model:is-show` | false |
| bottom | 面板距视口底部的位置 | 0px |
| allow-police-o | 允许输入旧式特殊警车 O | false |
| max-length | 最大字符数，最多 8 | 8 |
| overlay-target | 遮罩起始元素或选择器，只覆盖其下方页面；不传不显示遮罩 | undefined |

事件 `change(character, plateNumber)`、`del(plateNumber)`、`complete(plateNumber)`、`show`、`hide`、`update:modelValue`、`update:isShow`。实例方法 `show/hide/toggle/append/removeLast/validatePlateNumber`。基本格式校验支持普通及新能源车牌，可选特殊尾字。
