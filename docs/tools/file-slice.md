<script setup lang="ts">
import FileSliceToolDemo from '../demos/file-slice-tool-demo.vue'
</script>

# fileSliceMerge 文件切片与合并

选择文件后可立即看到切片数量、每片大小和 MD5，并逐片下载或下载全部。合并区可以直接使用刚生成的分片，也可以多选本地分片文件再合并下载。

## 交互示例

<DemoBlock>
<FileSliceToolDemo />
<template #source>

```ts
import fileSliceMerge from 'dzs-ui/tools/file-slice'

const sliced = await fileSliceMerge({
  file,
  type: 'slice',
  chunkSize: 1024 * 1024,
  md5: true,
})
const merged = await fileSliceMerge({
  file: sliced.list.map(part => new File([part.file], part.filename)),
  type: 'merge',
  fileName: sliced.filename,
})
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| file | `File`、`FileList` 或 `Blob[]` | 必填 |
| type | 操作类型 | `slice`、`merge`；默认 `slice` |
| md5 | 是否计算整体和分片 MD5 | `true`、`false`；默认 false |
| worker | 在 Web Worker 计算摘要，不支持时回退到主线程 | 文件达到 5 MiB 时自动启用 |
| chunkSize | 每片大小，单位字节，须为正整数 | 5 MiB |
| fileName | 合并后的文件名 | 从第一个分片名推断 |
| sort | 合并前按文件名末尾的分片序号排序 | `true`、`false`；默认 true |
| success / fail | 成功或失败回调 | — |

## 返回值

| type | 数据类型 | 说明 |
| --- | --- | --- |
| `slice` | `Promise<SliceResult>` | 成功时兑现为下方切片结果对象，success 接收同一对象 |
| `merge` | `Promise<MergeResult>` | 成功时兑现为下方合并结果对象，success 接收同一对象 |

两种操作均为异步操作，需要 `await` 取得结果；实际函数签名为 `Promise<SliceResult \| MergeResult>`，失败时先调用一次 `fail(error)`，再以同一个错误拒绝 Promise。启用 MD5 时在读取每个分片的同时累积整体摘要，避免再次读取完整文件。

### 切片返回字段

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| code | `200` | 成功状态码 |
| list | `FileChunk[]` | 文件分片列表 |
| list[].sort | `number` | 从 1 开始的分片序号 |
| list[].file | `Blob` | 当前分片数据 |
| list[].filename | `string` | 分片建议文件名，末尾包含序号 |
| list[].md5 | `string` | 分片摘要；md5 关闭时为空字符串 |
| filename | `string` | 原始文件名 |
| file | `File` | 原始文件 |
| md5 | `string` | 原文件摘要；md5 关闭时为空字符串 |

### 合并返回字段

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| code | `200` | 成功状态码 |
| file | `File` | 合并后的文件数据 |
| filename | `string` | 合并后的文件名 |

服务端上传与合并协议由业务项目负责实现。
