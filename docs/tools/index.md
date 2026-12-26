<script setup lang="ts">
import ToolsDemo from '../demos/tools-demo.vue'
</script>

# 工具函数整体导入

工具函数可从统一入口导入，也可从每个独立菜单页面给出的子路径按需导入。工具函数覆盖数组与对象、日期、浏览器能力、文件处理和网络请求；不会要求安装 Axios。

## 基础引入

```ts
import * as dzsTools from 'dzs-ui/tools'
```

## 交互示例

<DemoBlock>
<ToolsDemo name="all" />
<template #source>

```ts
import * as dzsTools from 'dzs-ui/tools'

const save = dzsTools.debounce((text: string) => console.log(text), 300)
const clone = dzsTools.deepClone({ name: 'dzs-ui' })
const id = dzsTools.guid()
const calendar = dzsTools.getCalendar(new Date())
const request = dzsTools.request

save('hello')
console.log(clone, id, calendar.lunarDayCn)
request.get('/api/users').then(console.log)
```

</template>
</DemoBlock>

## 工具菜单

- **基础工具**：debounce、throttle、deepClone、颜色主题。
- **数据处理**：二叉搜索树、HTML 图片处理、UUID、数组排序分组、树形搜索。
- **日期与浏览器**：日期格式化、农历公历换算、UA 与 App 环境判断、通知、水印、数字动画。
- **文件与加密**：Excel 读写、文件分片、加密解密、剪贴板。
- **网络**：Fetch HTTP、WebSocket、SSE、SignalR。

每一项都有独立菜单页，包含示例、参数和返回值表格。`dzsTools` 是导入的模块命名空间，各方法的返回数据以对应菜单中的表格为准。乘法表工具不在组件库工具入口中。
