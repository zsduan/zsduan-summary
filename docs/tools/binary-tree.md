<script setup lang="ts">
import ToolCatalogDemo from '../demos/tool-catalog-demo.vue'
</script>

# BinarySearchTree 二叉搜索树

二叉搜索树按值大小组织节点，支持插入、查找、删除，以及获取最小和最大节点。示例结果会在页面中直接显示。

## 效果展示

<DemoBlock>
<ToolCatalogDemo name="binary-tree" />
<template #source>

```ts
import BinarySearchTree from 'dzs-ui/tools/binary-tree'

const tree = new BinarySearchTree([8, 3, 10, 3])
const found = tree.find(3) // { data: 3, count: 2, left: null, right: null }
tree.remove(8)
const min = tree.getMinNode() // { data: 3, count: 2, ... }
const max = tree.getMaxNode() // { data: 10, count: 1, ... }
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| values | 构造时插入的初始值，可传任意可迭代对象 | 空数组 |

## 方法

| 方法 | 说明 | 返回值 |
| --- | --- | --- |
| insert(data) | 插入节点；相同值增加节点 count | `void` |
| find(data) | 查找指定值 | `BinaryTreeNode<T> \| null` |
| remove(data) | 删除一个指定值；重复值只减少 count | `boolean` |
| getMinNode(node?) | 获取指定子树或整棵树的最小节点 | `BinaryTreeNode<T> \| null` |
| getMaxNode(node?) | 获取指定子树或整棵树的最大节点 | `BinaryTreeNode<T> \| null` |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| new BinarySearchTree(values) | `BinarySearchTree<T>` | 包含节点增删查方法的树实例 |
| root | `BinaryTreeNode<T> \| null` | 树的根节点；空树为 `null` |
| insert(data) | `void` | 插入或增加重复次数，无返回值 |
| find(data) | `BinaryTreeNode<T> \| null` | 找到时返回节点，未找到时为 `null` |
| remove(data) | `boolean` | `true` 表示删除了一次该值；`false` 表示值不存在 |
| getMinNode(node?) | `BinaryTreeNode<T> \| null` | 返回最小节点；空子树为 `null` |
| getMaxNode(node?) | `BinaryTreeNode<T> \| null` | 返回最大节点；空子树为 `null` |

### 返回节点字段

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| data | `T` | 节点值 |
| count | `number` | 相同值插入次数 |
| left | `BinaryTreeNode<T> \| null` | 左子节点 |
| right | `BinaryTreeNode<T> \| null` | 右子节点 |

## 导入

```ts
import BinarySearchTree from 'dzs-ui/tools/binary-tree'
```
