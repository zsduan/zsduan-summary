<script setup lang="ts">
import DialogDemo from '../demos/dialog-demo.vue'
</script>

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

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `boolean` | `undefined` | — |
| is-show | 兼容 v-model:is-show | `boolean` | `undefined` | — |
| title | 标题 | `string` | `''` | — |
| width | 宽度；数字按 px 处理 | `string \| number` | `'50%'` | — |
| height | 高度；数字按 px 处理 | `string \| number` | `''` | — |
| options | 组件配置，详见上方示例 | `DzsDialogOptions` | `{}` | `Partial<Omit<DialogProps, 'modelValue' \| 'fullscreen' \| 'width' \| 'title'>> & Record<string, unknown>` |
| fullscreen | 全屏状态 | `boolean` | `false` | — |
| show-fullscreen | 显示全屏按钮 | `boolean` | `true` | — |
| background-color | 背景颜色 | `string` | `'transparent'` | — |
| font-color | 标题文字与关闭按钮颜色 | `string` | `'var(--el-text-color-primary, #333)'` | — |
| draggable | 是否拖拽；未设置时跟随原生配置 | `boolean` | `undefined` | — |
| resizable | 允许从两侧调整宽度 | `boolean` | `true` | — |
| min-width | 调整时最小宽度，单位 px | `number` | `400` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `value: boolean` | `void` |
| update:isShow | 同步对应 v-model | `value: boolean` | `void` |
| update:fullscreen | 同步对应 v-model | `value: boolean` | `void` |
| fullscreen-change | 全屏状态 | `value: boolean` | `void` |
| open | 对应原生生命周期事件 | 无 | `void` |
| opened | 对应原生生命周期事件 | 无 | `void` |
| close | 关闭时触发 | 无 | `void` |
| closed | 对应原生生命周期事件 | 无 | `void` |
| resize | 调整后的宽度，单位 px | `width: number` | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `header` | 自定义 header 区域 | `{ fullscreen: boolean, toggleFullscreen: () => void, ...原生 header 参数 }` | VNode 内容 |
| `title` | 自定义 title 区域 | 无 | VNode 内容 |
| `default` | 默认内容 | 无 | VNode 内容 |
| `footer` | 自定义 footer 区域 | 无 | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `open` | 打开 | 无 | `void` |
| `close` | 关闭 | 无 | `void` |
| `openFullscreen` | 进入全屏 | 无 | `void` |
| `closeFullscreen` | 退出全屏 | 无 | `void` |
| `toggleFullscreen` | 切换全屏 | 无 | `void` |

### 实例状态

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `isFullscreen` | `Ref<boolean>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |

