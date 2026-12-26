<script setup lang="ts">
import GroupSortToolDemo from '../demos/group-sort-tool-demo.vue'
</script>

# groupSort 数组分组与排序

可以选择要进行排序还是分组、使用哪个字段、排序方向，并即时查看结果。排序返回新数组，不修改原数据；分组结果以 Map 返回。

## 交互示例

<DemoBlock>
<GroupSortToolDemo />
<template #source>

```ts
import { groupSort } from 'dzs-ui/tools/group-sort'

const sorted = groupSort({ list: people, key: 'age', type: 'sort', order: 'asc' })
const grouped = groupSort({ list: people, key: 'department', type: 'group' })
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| list | 输入数组 | 必填 |
| key | 排序或分组字段；不传时排序基本值 | — |
| type | 处理类型 | `sort`、`group`；默认 `sort` |
| order | 排序方向 | `asc`、`desc`；默认 `asc` |
| compare | 自定义比较函数，优先于 key | — |

## 返回值

| type | 数据类型 | 说明 |
| --- | --- | --- |
| `sort` | `T[]` | 排序后的新数组；原数组不变 |
| `group` | `Map<unknown, T[]>` | 按字段值归类的 Map；每组包含原数组项 |

### 分组结果的读取值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| Map 的键 | `unknown` | 所选 key 字段的原始值，如部门名；保留其原始数据类型 |
| Map 的值 | `T[]` | 属于该组的原数组项，保持输入顺序；数组项保留原引用 |
| result.get(字段值) | `T[] \| undefined` | 读取指定分组的数组；分组不存在时为 `undefined` |
| result.size | `number` | 分组数量；空数组的分组结果为 0 |
