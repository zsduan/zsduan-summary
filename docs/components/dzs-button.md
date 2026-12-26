# Button 按钮

使用原生 `<button>`，按参考组件的方式编写。保留常用属性和样式，增加 `loading`、`loading-text`，支持左右图标插槽。

顶部的基础引入代码默认展开，方便直接复制。后续每种用法都可以直接操作，示例代码默认收起，点击对应展示下方的“展开代码”查看。

## 基础引入

在 Vue 页面中按需导入组件和样式，即可开始使用。

<DemoBlock default-open>
<ButtonDemo variant="import" />
<template #source>

```vue
<script setup lang="ts">
import { DzsButton } from 'dzs-ui/dzs-button'
import 'dzs-ui/theme-chalk/dzs-button.css'
</script>

<template>
  <dzs-button type="primary">主要按钮</dzs-button>
</template>
```

</template>
</DemoBlock>

## 基础按钮

使用 `type` 区分操作类型。

<DemoBlock>
<ButtonDemo variant="basic" />
<template #source>

```vue
<dzs-button>默认按钮</dzs-button>
<dzs-button type="primary">主要按钮</dzs-button>
<dzs-button type="success">成功按钮</dzs-button>
<dzs-button type="warning">警告按钮</dzs-button>
<dzs-button type="danger">危险按钮</dzs-button>
<dzs-button type="info">信息按钮</dzs-button>
```

</template>
</DemoBlock>

## 不同样式

通过 `plain`、`round`、`text` 和 `circle` 选择展示方式。

<DemoBlock>
<ButtonDemo variant="appearance" />
<template #source>

```vue
<dzs-button type="primary" plain>朴素按钮</dzs-button>
<dzs-button type="primary" round>圆角按钮</dzs-button>
<dzs-button type="primary" text>文字按钮</dzs-button>
<dzs-button type="primary" circle aria-label="新建">
  <template #icon-left>＋</template>
</dzs-button>
```

</template>
</DemoBlock>

## 左右图标

`icon-left` 和 `icon-right` 可以分别使用，也可以同时使用。

<DemoBlock>
<ButtonDemo variant="icons" />
<template #source>

```vue
<dzs-button type="primary">
  <template #icon-left>＋</template>
  新建项目
</dzs-button>

<dzs-button type="primary" plain>
  下一步
  <template #icon-right>→</template>
</dzs-button>

<dzs-button>
  <template #icon-left>↓</template>
  下载文件
  <template #icon-right>↗</template>
</dzs-button>
```

</template>
</DemoBlock>

## 加载状态

点击按钮体验异步提交。设置 `loading-text` 会替换按钮文字，不设置则保留原文字。

<DemoBlock>
<ButtonDemo variant="loading" />
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
async function submit() {
  loading.value = true
  try { await new Promise(resolve => setTimeout(resolve, 1200)) }
  finally { loading.value = false }
}
</script>

<template>
  <dzs-button type="primary" :loading="loading" loading-text="提交中…" @click="submit">
    提交表单
  </dzs-button>
  <dzs-button :loading="loading" @click="submit">
    保留原文字
  </dzs-button>
</template>
```

</template>
</DemoBlock>

加载时显示转圈图标，加载和禁用状态都不会触发 `click`；加载期间左侧图标由转圈图标替代，右侧插槽保留。

## 按钮尺寸

从大到小提供多个尺寸，也保留参考组件中的 `medium` 和 `mini`。

<DemoBlock>
<ButtonDemo variant="sizes" />
<template #source>

```vue
<dzs-button size="large">large</dzs-button>
<dzs-button size="default">default</dzs-button>
<dzs-button size="medium">medium</dzs-button>
<dzs-button size="small">small</dzs-button>
<dzs-button size="mini">mini</dzs-button>
```

</template>
</DemoBlock>

## 禁用状态

使用 `disabled` 禁用按钮，禁用后无法触发点击。

<DemoBlock>
<ButtonDemo variant="disabled" />
<template #source>

```vue
<dzs-button disabled>默认禁用</dzs-button>
<dzs-button type="primary" disabled>主要禁用</dzs-button>
<dzs-button type="primary" plain disabled>朴素禁用</dzs-button>
```

</template>
</DemoBlock>

以上示例基于全局安装，按需引入的方式见[安装与引入](../guide/installation#按需引入)。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 按钮语义 | `default / primary / success / warning / danger / info / ''` | `default` |
| size | 尺寸；兼容参考组件 | `large / default / medium / small / mini / ''` | `''` |
| loading | 加载状态，阻止点击 | `boolean` | `false` |
| loading-text | 加载时替换默认内容；空字符串保留原内容 | `string` | `''` |
| disabled | 禁用状态 | `boolean` | `false` |
| class-name | 额外类名，可与 `class` 同时使用 | `string` | `''` |
| plain | 朴素按钮 | `boolean` | `false` |
| round | 圆角按钮 | `boolean` | `false` |
| circle | 圆形按钮；图标按钮请提供 aria-label | `boolean` | `false` |
| text | 文字按钮 | `boolean` | `false` |
| native-type | 原生按钮类型 | `button / submit / reset` | `button` |
| icon | 左侧图标组件，也可以使用 icon-left 插槽 | `Component` | — |

默认高度 32px，`large` 为 40px，`medium` 为 36px，`small` 为 32px（12px 字号），`mini` 为 28px。`size="default"` 与默认尺寸相同。

`id`、`title`、`aria-label`、`data-*`、表单属性等通过 `$attrs` 直接传给原生按钮。

## Events

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| click | 非禁用且非加载时触发 | `MouseEvent` |
| 其他原生监听器 | focus、blur、keydown 等透传给原生 button | 对应原生事件 |

## Slots

| 名称 | 说明 |
| --- | --- |
| default | 按钮内容；loading 且提供 loadingText 时被替换 |
| icon-left | 左侧图标 |
| icon-right | 右侧图标 |
| icon | 兼容参考组件原来的左侧图标插槽；优先使用 icon-left |

## Exposes

| 名称 | 说明 | 类型 |
| --- | --- | --- |
| focus | 聚焦按钮 | `() => void` |
| blur | 移除焦点 | `() => void` |
| buttonRef | 原生按钮元素 | `HTMLButtonElement \| undefined` |

## 与原生组件共用主题

按钮自身不依赖 ElButton，样式复用 `--el-` 变量，因此仍可与原生 Element Plus 组件同步主题。

<DemoBlock>
<ThemeDemo />
<template #source>

```ts
import { setTheme } from 'dzs-ui/tools/color'

setTheme('#7254f3')
```

</template>
</DemoBlock>
