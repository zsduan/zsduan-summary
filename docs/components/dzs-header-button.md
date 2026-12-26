<script setup lang="ts">
import HeaderButtonDemo from '../demos/header-button-demo.vue'
</script>

# HeaderButton 顶部操作栏

迁移原来的新增、Excel 导入、批量删除及导出操作。按钮使用 `dzs-button`，导入使用基于 `el-upload` 的 `dzs-upload-file`。

## 基础引入

<DemoBlock default-open>
<ClientOnly><HeaderButtonDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { DzsHeaderButton } from 'dzs-ui/dzs-header-button'
import 'dzs-ui/theme-chalk/dzs-header-button.css'

function handleAction(action: string) {
  console.log(action)
}
</script>

<template>
  <dzs-header-button
    :rules="['add', 'import', 'delete', 'export']"
    label-position="left"
    :upload-props="{ autoUpload: false }"
    @btn-click="handleAction"
  />
</template>
```

</template>
</DemoBlock>

默认支持全部权限。示例显式关闭自动上传；实际接口上传可设置 `action`，并通过 `upload-props` 传入请求头、自定义上传等参数。批量删除在确认后发出事件，组件本身不删除业务数据，取消时不触发。

## 按权限展示导出项

<DemoBlock>
<ClientOnly><HeaderButtonDemo variant="permissions" /></ClientOnly>
<template #source>

```vue
<dzs-header-button
  :rules="['export-current', 'export-select']"
  label-position="left"
  @export-current="exportCurrentPage"
  @export-select="exportSelectedRows"
/>
```

</template>
</DemoBlock>

每个下拉项分别检查权限，不会因为启用了其中一项就显示全部导出项。

## 自定义插槽

<DemoBlock>
<ClientOnly><HeaderButtonDemo variant="slots" /></ClientOnly>
<template #source>

```vue
<dzs-header-button :rules="[]" label-position="left">
  <template #left>当前选中 3 条</template>
  <dzs-button type="primary" plain @click="refresh">刷新</dzs-button>
  <template #right>自定义操作区</template>
</dzs-header-button>
```

</template>
</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| label-position | 操作栏对齐方式 | `'left' \| 'center' \| 'right'` | `'right'` | `'left' \| 'center' \| 'right'` |
| rules | 允许展示的操作 | `DzsHeaderButtonRule[]` | `['add', 'import', 'export', 'export-all', 'export-current', 'export-select', 'delete']` | — |
| is-batch-delete | true 时禁用批量删除 | `boolean` | `false` | — |
| action | 上传地址 | `string` | `'#'` | — |
| upload-props | 导入面板的 UploadFile 配置 | `Partial<DzsUploadFileProps>` | `{}` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| add | 对应操作触发；batchDelete 在确认后触发 | 无 | `void` |
| export | 对应操作触发；batchDelete 在确认后触发 | 无 | `void` |
| exportAll | 对应操作触发；batchDelete 在确认后触发 | 无 | `void` |
| exportCurrent | 对应操作触发；batchDelete 在确认后触发 | 无 | `void` |
| exportSelect | 对应操作触发；batchDelete 在确认后触发 | 无 | `void` |
| batchDelete | 对应操作触发；batchDelete 在确认后触发 | 无 | `void` |
| batch-delete | 用户确认后触发一次 | 无 | `void` |
| btnClick | 触发 btnClick 时通知 | `action: DzsHeaderButtonAction` | `void` |
| btn-click | add、export、exportAll、exportCurrent、exportSelect 或 batchDelete | `action: DzsHeaderButtonAction` | `void` |
| changeFile | 触发 changeFile 时通知 | `files: DzsUploadFileItem[]` | `void` |
| change-file | 当前文件数组 | `files: DzsUploadFileItem[]` | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `left` | 自定义 left 区域 | 无 | VNode 内容 |
| `default` | 默认内容 | 无 | VNode 内容 |
| `right` | 自定义 right 区域 | 无 | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `getRules` | 判断操作权限 | `rule: DzsHeaderButtonRule \| DzsHeaderButtonRule[]` | `boolean` |
| `exportMethod` | 触发对应导出操作 | `action: DzsHeaderButtonAction` | `void` |
| `batchDelete` | 确认后触发批量删除 | 无 | `Promise<void>` |

