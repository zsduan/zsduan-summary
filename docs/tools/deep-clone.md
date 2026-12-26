<script setup lang="ts">
import ToolsDemo from '../demos/tools-demo.vue'
</script>

# deepClone 深拷贝

复制对象及其嵌套数据，保留循环引用和共享引用的关系。

## 基础引入

```ts
import { deepClone } from 'dzs-ui/tools/deep-clone'
```

## 用法

<DemoBlock>
<ToolsDemo name="deep-clone" />
<template #source>

```ts
import { deepClone } from 'dzs-ui/tools/deep-clone'

const key = { id: 1 }
const original = {
  createdAt: new Date(),
  pattern: /vue/gi,
  map: new Map([[key, new Set([key])]]),
  self: null as unknown,
}
original.self = original

const copy = deepClone(original)
copy !== original  // true
copy.self === copy // true
```

</template>
</DemoBlock>

## API

签名：`deepClone<T>(value: T): T`。

支持 Date、RegExp（含 lastIndex）、Map 的键和值、Set、稀疏数组、符号键、属性描述符、ArrayBuffer 与视图。普通对象保留原型。

函数、Promise、WeakMap、WeakSet、DOM 节点和不可变的 File/Blob 保留引用。自定义类的私有字段不能通过通用深拷贝重建，这类对象请使用专用复制方法。

兼容原需求中的 `dzs-ui/tools/deepClone` 路径，新代码推荐短横线路径 `dzs-ui/tools/deep-clone`。
