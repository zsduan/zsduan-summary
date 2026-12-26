# Table 表格

基于 `el-table`，融合 summary 与 admin 的列配置、操作列、分页、复选及侧栏工具。兼容原来的 `tableHeader`、`list`、`tableOptions`、`operationOption` 与事件名称，支持 `user.profile.name` 这类嵌套字段。

## 基础引入与操作列

<DemoBlock default-open>
<ClientOnly><TableDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsTable } from 'dzs-ui/dzs-table'
import type { TableHeader, DzsTableChange } from 'dzs-ui/dzs-table'
import 'dzs-ui/theme-chalk/dzs-table.css'

const columns: TableHeader[] = [
  { label: '姓名', key: 'name' },
  { label: '城市', key: 'profile.city' },
  { label: '金额', key: 'amount', props: { sortable: true } },
]
const rows = ref([
  { id: 1, name: '张三', profile: { city: '杭州' }, amount: 125 },
  { id: 2, name: '李四', profile: { city: '上海' }, amount: 250 },
])
function change(event: DzsTableChange) {
  console.log(event.status, event.data)
}
</script>

<template>
  <dzs-table
    :list="rows" :table-header="columns" border
    :table-options="{ rowKey: 'id' }"
    :operation="['edit', 'detail', 'delete']"
    :operation-option="{ fixed: 'right', width: 190 }"
    @change="change"
  />
</template>
```

</template>
</DemoBlock>

整体安装 `app.use(DzsUI)` 后可直接写 `<dzs-table>`。单独导入时按上面方式引入样式；Vue 和 Element Plus 沿用项目已有依赖。编辑、详情、删除只发出事件，由业务页面处理接口和确认框。操作顺序与 `operation` 数组一致；`details`、`del` 也作为 `detail`、`delete` 的别名支持。

## 单元格、动态字段与表头插槽

<DemoBlock>
<ClientOnly><TableDemo variant="slots" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import type { TableHeader } from 'dzs-ui/dzs-table'
const columns: TableHeader[] = [
  { label: '姓名', key: 'name' },
  { label: '状态', key: 'enabled', isSlot: true },
  { label: '城市', key: 'profile.city', isSlot: true },
]
const citySlot = 'profile.city'
</script>

<template>
  <dzs-table :list="rows" :table-header="columns" :operation-option="{ width: 180 }">
    <template #enabled="{ row, $index }">
      <span>{{ $index + 1 }}：{{ row.enabled ? '启用' : '停用' }}</span>
    </template>
    <template #enabledHeader><strong>自定义状态表头</strong></template>
    <template #[citySlot]="{ value }"><span>{{ value }}</span></template>
    <template #button="{ row }"><dzs-button text @click="view(row)">查看</dzs-button></template>
  </dzs-table>
</template>
```

</template>
</DemoBlock>

单元格插槽提供 `{ row, column, $index, value }`，表头插槽名为 `${key}Header`。`button` 提供 `{ row, column, $index }`。`row` 是当前表格内部行；更新业务数据建议按 `row.id` 修改外部 `list`。

## render 函数：普通 .vue 使用 h()

<DemoBlock>
<ClientOnly><TableDemo variant="render" /></ClientOnly>
<template #source>

```ts
import { h } from 'vue'
import { DzsButton } from 'dzs-ui/dzs-button'
import type { TableHeader } from 'dzs-ui/dzs-table'

interface Row extends Record<string, unknown> {
  id: number
  name: string
  enabled: boolean
}

const columns: TableHeader<Row>[] = [
  { label: '姓名', key: 'name' },
  {
    label: '状态', key: 'enabled',
    render: row => h('div', { style: { color: row.enabled ? '#67c23a' : '#909399' } }, row.enabled ? '启用' : '停用'),
  },
  {
    label: '操作', key: 'action',
    render: (row, { $index, value }) => h(DzsButton, {
      text: true,
      onClick: () => console.log(row.id, $index, value),
    }, () => '查看 ' + row.name),
  },
]
```

</template>
</DemoBlock>

在普通 `<script setup lang="ts">` 中就能写 `render`，无需 JSX 插件。签名为 `render(row, { row, column, $index, value })`，可以返回 Vue 节点、文本、数字、节点数组或 `null`。渲染优先级为 **render → 同名插槽 → 原生列显示 / formatter**。字符串作为文本显示，不作为 HTML 注入。

## .vue 中直接返回 div：TSX 写法

<DemoBlock>
<ClientOnly><TableJsxDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="tsx">
import { ref } from 'vue'
import { DzsTable, DzsButton } from 'dzs-ui'
import type { TableHeader } from 'dzs-ui'
import 'dzs-ui/dist/style.css'

interface Row extends Record<string, unknown> { id: number; name: string; count: number }
const rows = ref<Row[]>([{ id: 1, name: '张三', count: 0 }])
const columns: TableHeader<Row>[] = [
  { label: '姓名', key: 'name' },
  { label: '计数', key: 'count', render: row => <div>当前计数：{row.count}</div> },
  {
    label: '操作', key: 'actions',
    render: (row, { $index }) => <DzsButton onClick={() => rows.value[$index].count++}>给 {row.name} +1</DzsButton>,
  },
]
</script>
<template>
  <dzs-table :list="rows" :table-header="columns" :show-sider="false" />
</template>
```

项目使用 Vite 时安装匹配 Vite 版本的 Vue JSX 插件（本仓库 Vite 5 使用 4.x）：

```sh
pnpm add -D @vitejs/plugin-vue-jsx@^4
```

```ts
// vite.config.ts：保留原来的 vue()，添加 vueJsx()
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'vite'
export default defineConfig({ plugins: [vue(), vueJsx()] })
```

```json
// tsconfig.json 的 compilerOptions
{ "jsx": "preserve", "jsxImportSource": "vue" }
```

</template>
</DemoBlock>

上面的实时示例就是 `.vue` 文件中的 `lang="tsx"`。普通 `lang="ts"` 不能直接写 `<div>`，使用前一节的 `h()` 或插槽即可。

## 复选、禁选与选择回显

<DemoBlock>
<ClientOnly><TableDemo variant="selection" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { DzsTableExpose } from 'dzs-ui/dzs-table'
const table = ref<DzsTableExpose>()
// rows 中 selectable: false 的行默认不可选。
async function selectRows() { await table.value?.setSelection([rows.value[0], rows.value[2]]) }
function clear() { table.value?.setSelection() }
</script>
<template>
  <dzs-button @click="selectRows">选中第 1、3 行</dzs-button>
  <dzs-button @click="clear">清空选择</dzs-button>
  <dzs-table ref="table" :list="rows" :table-header="columns" show-checkbox
    :table-options="{ rowKey: 'id' }" :selection-option="{ reserveSelection: true }"
    @selection-change="selected = $event" />
</template>
```

</template>
</DemoBlock>

`setSelection` 按 `row-key` 将外部行映射到内部副本，重复调用保持选中；传第二个参数 `false` 可取消指定行。未配置 `row-key` 时支持原 `list` 行对象及表格回调中的行。`selectionOption` 透传复选列配置，可提供自定义 `selectable(row, index)`。

## 分页、每页条数与业务请求

<DemoBlock>
<ClientOnly><TableDemo variant="pagination" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DzsTablePageChange } from 'dzs-ui/dzs-table'
const page = ref(1)
const size = ref(10)
// 本地数据分页示例；接口分页时直接把响应 rows 传给 list。
const visibleRows = computed(() => allRows.value.slice((page.value - 1) * size.value, page.value * size.value))
function pageChanged(event: DzsTablePageChange) {
  if (event.status === 'size') page.value = 1
  // 接口分页：在这里根据 page.value / size.value 请求数据。
}
</script>
<template>
  <dzs-table v-model:current-page="page" v-model:page-size="size"
    :list="visibleRows" :table-header="columns" :total="allRows.length" :max-size="10"
    :pagination-options="{ pageSizes: [10, 20, 40] }" footer-position="left"
    @on-page-change="pageChanged" />
</template>
```

</template>
</DemoBlock>

保持原来的接口分页语义：组件**不自动截取 list，也不发请求**。仅在 `showPage && total > maxSize` 时显示分页。`maxSize` 为初始条数及默认档位基数；`currentPage/pageSize` 可双向绑定。原 `change/onChange`、`sizeChange/currentChange`、admin 的 `onPageChange` 均保留，业务请求选择其中一个事件监听即可，避免重复请求。

## 侧栏搜索、列设置和行高

<DemoBlock>
<ClientOnly><TableDemo variant="tools" /></ClientOnly>
<template #source>

```vue
<dzs-table ref="table" :list="rows" :table-header="columns"
  :show-siders="['search', 'column', 'height']"
  @sider-search="filteredRows = $event"
  @on-sider-change="visibleColumns = $event"
  @height-change="density = $event" />
```

```ts
table.value?.search('张三', 'name')
table.value?.search('') // 清除筛选
table.value?.setVisibleColumns(['name', 'amount'])
table.value?.setDensity('mini') // '' | mini | middle | max
```

</template>
</DemoBlock>

右侧按钮分别打开搜索、列设置和行高面板。列设置按 `key` 标识，标签相同也能分别选择；所有列隐藏后，工具栏仍可恢复。`isShow: false` 可配置初始隐藏列。`showSider: false` 隐藏工具栏，`showSiders` 可只保留部分工具。

搜索是对当前 `list` 的不区分大小写的文本包含匹配，支持嵌套字段，不把输入当正则，也不改写原数据。刷新 `list` 后会使用新数据重新筛选。超过 200 条（包含树节点）默认关闭非空搜索，`forceSearch` 可开启；清空搜索始终可用。行高沿用旧 `dzs-table-height` 本地存储，存储不可用时仍可使用。

## 树形表格与树搜索

<DemoBlock>
<ClientOnly><TableDemo variant="tree" /></ClientOnly>
<template #source>

```vue
<dzs-table :list="treeRows" :table-header="columns"
  :table-options="{ rowKey: 'id', defaultExpandAll: true, treeProps: { children: 'nodes', hasChildren: 'hasChildren' } }" />
```

```ts
const treeRows = [
  { id: 1, name: '研发团队', nodes: [{ id: 2, name: '张三' }, { id: 3, name: '李四' }] },
  { id: 4, name: '产品团队' },
]
```

</template>
</DemoBlock>

保留 `tree-props` / `treeProps` 和自定义子级字段。子节点命中时保留祖先路径；父节点命中时保留其子树，不会像旧搜索那样删除 children。懒加载树仍由 Element Plus 的 `lazy/load` 配置驱动，侧栏只搜索已经传入的数据。

## 多级表头与 renderHeader

<DemoBlock>
<ClientOnly><TableDemo variant="grouped" /></ClientOnly>
<template #source>

```ts
import { h } from 'vue'
import type { TableHeader } from 'dzs-ui/dzs-table'
const columns: TableHeader[] = [
  { label: '序号', key: 'id', width: 75 },
  { label: '用户信息', key: 'group', children: [{ label: '姓名', key: 'name' }, { label: '城市', key: 'profile.city' }] },
  { label: '金额', key: 'amount', renderHeader: (item, { $index }) => h('span', { title: `第 ${$index + 1} 列` }, item.label + '（元）') },
]
```

</template>
</DemoBlock>

`children` 可递归组成多级表头。分组列也建议设置唯一 `key`，便于列设置。`renderHeader(item, scope)` 优先于 `${key}Header` 插槽；原生 `props.renderHeader` 仍可直接透传。

## 原生排序、筛选、格式化、合计与事件

<DemoBlock>
<ClientOnly><TableDemo variant="native" /></ClientOnly>
<template #source>

```ts
const columns: TableHeader[] = [
  { label: '姓名', key: 'name' },
  { label: '城市', key: 'profile.city', props: {
    filters: [{ text: '杭州', value: '杭州' }, { text: '上海', value: '上海' }],
    filterMethod: (value: string, row: Record<string, unknown>) => (row.profile as { city: string }).city === value,
  } },
  { label: '金额', key: 'amount', props: { sortable: true, formatter: (row: Record<string, unknown>) => '¥ ' + Number(row.amount).toFixed(2) } },
]
```

```vue
<dzs-table :list="rows" :table-header="columns" :height="230"
  :table-options="{ rowKey: 'id', showSummary: true, highlightCurrentRow: true }"
  @row-click="rowClicked" @sort-change="sortChanged">
  <template #append><div>表格末尾的附加内容</div></template>
</dzs-table>
```

</template>
</DemoBlock>

`tableOptions` 与未声明属性 / 原生事件透传给 `el-table`，列的 `props` 透传给 `el-table-column`。`sortable: 'custom'`、固定列、展开列、行列合并、懒加载等继续使用原生配置。默认插槽可以补充手写 `<el-table-column>`，`empty/append` 原生插槽会转交给表格。

## 空状态与 loading

<DemoBlock>
<ClientOnly><TableDemo variant="states" /></ClientOnly>
<template #source>

```vue
<dzs-table :list="rows" :table-header="columns" :loading="loading" border
  element-loading-text="正在加载…" :show-sider="false">
  <template #empty>暂无数据，请调整搜索条件。</template>
  <template #no-columns>请先选择需要显示的列。</template>
</dzs-table>
```

</template>
</DemoBlock>

未传 `height` 时高度随内容适应，传数字或 CSS 尺寸可固定表格高度。表格使用自身滚动区域，外层不会额外套一层滚动容器。

## Props

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| table-header | `TableHeader[]`；支持 `label/key/width/isSlot/props/render/renderHeader/children/isShow` | `[]` |
| list | 本页或本地完整数据，由业务决定 | `[]` |
| operation | `edit/detail/delete`，兼容 `details/del` | `[]` |
| operation-option / operation-width | 原生操作列配置 / 旧版独立列宽；配置中的 width 优先 | `{}` / 自适应估算 |
| table-options | `el-table` 配置 | `{}` |
| border / loading / height | 边框、加载状态、高度 | false / false / 随内容 |
| show-checkbox / selection-option | 显示复选列 / 复选列原生配置 | false / `{}` |
| show-operation | 显示操作列，至少配置操作或 button 插槽时出现 | true |
| show-sider / show-siders | 显示侧栏 / 侧栏工具 | true / `['search','column','height']` |
| force-search | 允许对超过 200 条的当前数据搜索 | false |
| show-page / total / max-size | 显示分页、总数、初始每页条数 | true / 0 / 10 |
| current-page / page-size | 可选 `v-model:current-page` / `v-model:page-size` | 1 / maxSize |
| pagination-options | 原生分页配置，如 layout、pageSizes、background | `{}` |
| footer-position | left / center / right | right |

## Events

| 事件 | 参数 |
| --- | --- |
| change / onChange | `{ status, title, data, size }`，size 为旧 admin 兼容字段，与 data 相同 |
| onPageChange | `{ status: 'size' \| 'page', title, data: number }` |
| sizeChange / currentChange | 每页条数 / 页码 |
| onEdit / onDetails / onDelete | 当前行 |
| selectionChange | 当前选中行数组 |
| onSiderChange | 当前可见列数组 |
| siderSearch | 搜索结果数组 |
| heightChange | `'' / mini / middle / max` |
| onFormBoxWidthChange | 容器宽度，单位 px |

状态值沿用 `size/page/edit/details/delete`。模板推荐 kebab-case，例如 `@on-page-change`、`@selection-change`；原 camelCase 监听写法也可用。`tableOptions.onSelectionChange` 等原生回调也会保留。

## Slots 与实例方法

| 插槽 | 作用 |
| --- | --- |
| `${key}` / `${key}Header` | 单元格 / 列表头 |
| button | 操作列追加按钮 |
| default | 追加手写原生列 |
| empty / append | 原生无数据 / 表格追加内容 |
| no-columns | 没有可见列时的提示 |
| pagination-before / pagination-after | 分页前后内容 |

| ref 方法 | 作用 |
| --- | --- |
| getTableMethods() | 返回原生表格代理；同时兼容 `.doLayout()` 和 `.value?.doLayout()` 两种旧调用 |
| setSelection(rows?, selected = true) | 设置行选中；省略 rows 清空 |
| clearSelection() / getSelectionRows() | 清空 / 读取选中行 |
| search(value, key?) | 搜索当前数据，返回结果 |
| setVisibleColumns(keys) | 设置可见的顶层列 key |
| setDensity(value) | 设置行高并保存本地偏好 |
| getTableData() | 获取当前搜索结果的深拷贝 |
| onEdit(row) / onDetails(row) / onDel(row) | 手动触发对应操作事件 |

内部数据副本使用组件库 `tools/deep-clone`，不通过 JSON 复制，所以日期、格式化函数和 render 函数均可正常使用。
