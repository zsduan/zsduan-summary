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

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| label-position | left / center / right | right |
| rules | add、import、delete、export、export-all、export-current、export-select | 全部 |
| is-batch-delete | 沿用原含义，true 时**禁用**批量删除 | false |
| action | Excel 上传地址 | # |
| upload-props | 传给 dzs-upload-file，默认文件类型为 xls / xlsx | {} |

## Events

| 事件 | 参数 / 说明 |
| --- | --- |
| add / export | 新增 / 普通导出 |
| export-all / export-current / export-select | 导出全部 / 当前页面 / 选中 |
| batch-delete | 用户确认后触发一次 |
| btn-click | add、export、exportAll、exportCurrent、exportSelect 或 batchDelete |
| change-file | 当前文件数组 |

原来的 `btnClick`、`changeFile`、`batchDelete`、`exportAll`、`exportCurrent`、`exportSelect` 监听写法继续可用。Vue 3 会匹配对应的短横线事件，每次操作只发一次事件，避免重复执行接口。

## Slots 与实例方法

`left`、`default`、`right` 按顺序展示，`rules=[]` 时仍保留自定义插槽。

组件 ref 提供 `getRules(ruleOrArray)`、`exportMethod(action)`、`batchDelete()`。
