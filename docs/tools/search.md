<script setup lang="ts">
import SearchToolDemo from '../demos/search-tool-demo.vue'
</script>

# search 数组与树形模糊搜索

`search` 是旧版 `fuzzySearch` 的新名称，支持指定字段搜索、对象全字段搜索、树形子节点递归和完全匹配。每个场景都会显示真实返回数组。

## 指定 key 模糊搜索

<DemoBlock>
<SearchToolDemo mode="key" />
<template #source>

```ts
import { search } from 'dzs-ui/tools/search'

const result = search({
  data: cities,
  keyword: '重庆',
  key: 'name',
})
```

</template>
</DemoBlock>

## 不传 key 的对象搜索

<DemoBlock>
<SearchToolDemo mode="no-key" />
<template #source>

```ts
const result = search({ data: cities, keyword: 'chongqing' })
```

</template>
</DemoBlock>

## 多层级数组对象搜索

<DemoBlock>
<SearchToolDemo mode="tree" />
<template #source>

```ts
const result = search({
  data: cityTree,
  keyword: '桂花园',
  childrenKey: 'children',
})
```

</template>
</DemoBlock>

## 完全匹配

<DemoBlock>
<SearchToolDemo mode="exact" />
<template #source>

```ts
const result = search({
  data: cities,
  keyword: '重庆',
  key: 'name',
  exact: true,
})
```

</template>
</DemoBlock>

## 参数说明

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| data | 原始数组 | 必填 |
| keyword | 搜索关键词；空字符串返回原数组副本 | 必填 |
| key | 指定对象字段；不传时搜索对象字段 | — |
| childrenKey | 子级数组字段，用于多层级递归 | — |
| exact | 是否完全匹配 | `true`、`false`；默认 false |
| caseSensitive | 是否区分大小写 | `true`、`false`；默认 false |

## 返回参数说明

返回值说明：

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| 搜索结果 | `T[]` | 命中的原始数组项组成的新数组，不修改输入数组 |
| 树形搜索结果 | `T[]` | 命中的原节点对象组成的数组，节点字段和数据类型保持原样 |

## 导入

```ts
import { search } from 'dzs-ui/tools/search'
// 也可以使用旧项目兼容入口：import Search from 'dzs-ui/tools/search'
```
