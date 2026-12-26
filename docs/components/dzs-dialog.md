# Dialog 弹窗

基于 `el-dialog` 迁移，保留原接口、标题拖动、横向缩放和全屏切换。拖动复用 Element Plus，不再注册 Vue 2 全局指令。

## 基础引入

<DemoBlock default-open>
<ClientOnly><DialogDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsDialog } from 'dzs-ui/dzs-dialog'
import { DzsButton } from 'dzs-ui/dzs-button'
import 'dzs-ui/theme-chalk/dzs-button.css'
import 'dzs-ui/theme-chalk/dzs-dialog.css'

const visible = ref(false)
</script>

<template>
  <dzs-button @click="visible = true">打开弹窗</dzs-button>
  <dzs-dialog v-model="visible" title="弹窗示例" :width="600">
    <p>拖动标题移动窗口，拖动两侧调整宽度，双击标题切换全屏。</p>
    <template #footer>
      <dzs-button @click="visible = false">关闭</dzs-button>
    </template>
  </dzs-dialog>
</template>
```

</template>
</DemoBlock>

## 兼容原 isShow

<DemoBlock>
<ClientOnly><DialogDemo variant="legacy" /></ClientOnly>
<template #source>

```vue
<dzs-dialog
  v-model:is-show="visible"
  title="原有弹窗"
  width="60%"
  height="180px"
  :options="{ closeOnClickModal: false }"
  @close="onClose"
>
  弹窗内容
</dzs-dialog>
```

</template>
</DemoBlock>

支持 `v-model:isShow` 和 `v-model:is-show`。Vue 2 的 `.sync` 需改成 Vue 3 的 `v-model:is-show`。默认 `v-model` 和旧模型同时传入时，以默认 `v-model` 为准。

## 自定义标题、底部与颜色

<DemoBlock>
<ClientOnly><DialogDemo variant="custom" /></ClientOnly>
<template #source>

```vue
<dzs-dialog
  v-model="visible"
  background-color="var(--el-color-primary-light-9)"
  font-color="var(--el-color-primary)"
>
  <template #title><strong>自定义标题</strong></template>
  自定义内容
  <template #footer><dzs-button @click="visible = false">确定</dzs-button></template>
</dzs-dialog>
```

</template>
</DemoBlock>

颜色只影响当前弹窗。保留原 `title` 插槽，新增 `header` 插槽可完整替换标题栏，原生插槽参数及 `fullscreen`、`toggleFullscreen` 会传入该插槽。

## Props

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| model-value / is-show | 默认模型 / 原组件模型 | false |
| title | 标题 | 空字符串 |
| width | 窗口宽度，数字为 px | 50% |
| height | 内容区高度，设置后可滚动；全屏时适应剩余空间 | 自动 |
| options | el-dialog 原生配置；未声明属性也透传 | {} |
| fullscreen | 全屏状态，支持 v-model:fullscreen | false |
| show-fullscreen | 显示全屏按钮，并启用双击标题切换 | true |
| background-color / font-color | 当前弹窗标题背景 / 文字和关闭按钮颜色 | transparent / 主题文字色 |
| draggable | 标题拖动，也可从 options.draggable 控制 | true |
| resizable / min-width | 两侧调整宽度 / 最小宽度；窄屏自动适配 | true / 400 |

默认挂载到 body，避免被文档示例容器裁剪，可通过原生 `append-to-body` 属性或 `options.appendToBody` 覆盖。左右缩放保留原组件的居中调整方式，全屏期间不显示缩放边缘。

## Events

| 事件 | 参数 / 说明 |
| --- | --- |
| update:modelValue / update:isShow | 显示状态 |
| open / opened / close / closed | 对应原生生命周期事件 |
| update:fullscreen / fullscreen-change | 全屏状态 |
| resize | 调整后的宽度，单位 px |

## Slots 与实例方法

支持 `default`、原 `title`、`header`、`footer`，其余插槽透传至 `el-dialog`。

组件 ref 提供 `open()`、`close()`、`openFullscreen()`、`closeFullscreen()`、`toggleFullscreen()` 和 `isFullscreen`。关闭按钮、Esc、遮罩及实例 `close()` 均沿用原生 `beforeClose` 行为。
