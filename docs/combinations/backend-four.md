<script setup lang="ts">
import BackendFourDemo from '../demos/backend-four-demo.vue'
</script>

# 后台四件套

把搜索表单、顶部操作按钮、数据表格和弹窗组合成一个用户管理页面。新增和编辑会更新当前页面的数据，详情复用表单的 `details` 状态；导入、导出、删除只提示点击结果。

## 基础引入

```ts
import { DzsForm, DzsTable, DzsHeaderButton, DzsButton, DzsDialog } from 'dzs-ui'
import type { DzsFormOptions, DzsFormExpose, TableHeader } from 'dzs-ui'
import 'dzs-ui/dist/style.css'
```

整体安装过 `app.use(DzsUI)` 的项目可以直接使用这些组件标签。

## 组合展示

<DemoBlock>
<ClientOnly><BackendFourDemo /></ClientOnly>
<template #source>

<<< ../demos/backend-four-demo.vue

</template>
</DemoBlock>

示例代码中的 `../../src` 和 `../../src/tools/deep-clone` 是本仓库源码路径，在业务项目中分别替换为 `dzs-ui` 和 `dzs-ui/tools/deep-clone`。

## 操作说明

| 操作 | 展示效果 |
| --- | --- |
| 搜索 / 重置 | 根据姓名、年龄、性别筛选，重置后恢复全部记录 |
| 新增 | 打开新增弹窗，使用表单校验，保存后加入列表 |
| 编辑 | 回填当前行；保存后更新列表，取消不修改原记录 |
| 详情 | 复用同一套表单配置，`status="details"` 显示只读详情 |
| 导入 | 提示“点击了导入” |
| 删除 / 删除全部 | 提示点击结果，保留示例数据 |
| 导出全部 / 当前页 / 选中 | 提示点击的导出范围和对应条数 |
| 恢复示例 | 恢复初始数据及搜索条件 |

表格保留列设置、当前页搜索、行高、复选和分页。所有数据只保存在当前页面内存中，刷新后恢复初始状态。
