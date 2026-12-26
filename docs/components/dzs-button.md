<script setup lang="ts">
import ButtonDemo from '../demos/dzs-button-demo.vue'
import ThemeDemo from '../demos/theme-demo.vue'
</script>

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

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| type | 组件语义类型 | `DzsButtonType` | `'default'` | `'' \| 'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` |
| size | 显示尺寸 | `DzsButtonSize` | `''` | `'' \| 'default' \| 'large' \| 'small' \| 'medium' \| 'mini'` |
| loading | 加载状态 | `boolean` | `false` | — |
| disabled | 禁用组件 | `boolean` | `false` | — |
| loading-text | 加载时的替代文字 | `string` | `''` | — |
| class-name | 附加类名 | `string` | `''` | — |
| plain | 朴素风格 | `boolean` | `false` | — |
| round | 圆角风格 | `boolean` | `false` | — |
| circle | 圆形风格 | `boolean` | `false` | — |
| text | 显示文字 | `boolean` | `false` | — |
| native-type | 原生按钮类型 | `'button' \| 'submit' \| 'reset'` | `'button'` | `'button' \| 'submit' \| 'reset'` |
| icon | 左侧图标 | `Component` | `undefined` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| click | 非禁用且非加载时触发 | `value: MouseEvent` | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `icon-left` | 自定义 icon-left 区域 | 无 | VNode 内容 |
| `icon` | 自定义 icon 区域 | 无 | VNode 内容 |
| `default` | 默认内容 | 无 | VNode 内容 |
| `icon-right` | 自定义 icon-right 区域 | 无 | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `focus` | 聚焦 | 无 | `void` |
| `blur` | 移除焦点 | 无 | `void` |

### 实例状态

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `buttonRef` | `Ref<HTMLButtonElement \| undefined>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |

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
