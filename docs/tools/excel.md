<script setup lang="ts">
import ExcelToolDemo from '../demos/excel-tool-demo.vue'
</script>

# Excel 读取与导出

读取 xls/xlsx 工作簿并转换为 JSON、HTML、CSV、公式和文本；支持本地 File、ArrayBuffer 文件流和网络 URL。页面默认生成一份示例工作簿，可以直接试每种读取方式。

## 效果展示

<DemoBlock>
<ExcelToolDemo />
<template #source>

```ts
import { withBase } from 'vitepress'
import { readeExcel, readeXlsx, asyncReadeExcel, exportCsv, exportXls, exportXlsx } from 'dzs-ui/tools/excel'

const byRef = await readeExcel({ file: fileRef.value })
const byId = await readeExcel({ file: document.querySelector('#excel-file')!.files![0] })
const byStream = await readeExcel({ file: await file.arrayBuffer() })
// 文档站资源跟随部署子路径；业务项目可替换为自己的文件 URL。
const byUrl = await readeExcel({ file: withBase('/demo/excel-sample.xlsx') })
const byPromise = await asyncReadeExcel({ file })
const compatible = await readeXlsx({ file })

exportCsv(byRef)
exportXls(byRef)
exportXlsx(byRef)
```

</template>
</DemoBlock>

## 读取方法

| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `readeExcel({ file })` | `File`、`Blob`、`ArrayBuffer` 或 URL 字符串 | `Promise<ExcelResult>` | 主读取方法；所有格式都通过此方法处理 |
| ref 读取 | `fileRef.value`，类型为 `File` | `Promise<ExcelResult>` | 在 Vue 中从 ref 取得选中的 File，再传入 `readeExcel` |
| id 读取 | `HTMLInputElement.files[0]` | `Promise<ExcelResult>` | 从 DOM 文件 input id 取得 File，再传入 `readeExcel` |
| 文件流读取 | `await file.arrayBuffer()` | `Promise<ExcelResult>` | 传入 ArrayBuffer，适合已由其他逻辑读取的文件数据 |
| URL 读取 | 可访问的文件 URL 字符串 | `Promise<ExcelResult>` | 内部 fetch 文件；跨域地址需服务端允许 CORS |
| `asyncReadeExcel({ file })` | 与 `readeExcel` 相同 | `Promise<ExcelResult>` | Promise 兼容方法名 |
| `readeXlsx({ file })` | 与 `readeExcel` 相同 | `Promise<ExcelResult>` | 兼容旧项目方法名 |

ref 和 id 是获取浏览器 File 的方式，不是独立解析器；取得 File 后都调用 `readeExcel`。

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| file | `File`、`Blob`、`ArrayBuffer` 或 URL 字符串 | 必填 |
| tableConfig | HTML 表格样式配置，可设置 border、padding | 默认边框和内边距 |
| success | 读取成功回调，参数为 ExcelResult | — |
| fail | 读取失败回调，参数为 Error | — |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| code | `200` | 成功状态码 |
| msg | `'success'` | 读取状态 |
| xlsxname | `string` | 工作簿文件名 |
| sheet_name | `string[]` | 工作表名称列表 |
| data | `Record<string, unknown[]>` | 每个工作表的 JSON 行数据 |
| jsonData | `Record<string, unknown[][]>` | 表格单元格及合并信息；当前普通单元格读取结果为空数组 |
| html | `Record<string, string>` | 每个工作表转换得到的 HTML 表格 |
| cvs | `Record<string, string>` | 每个工作表的 CSV 字符串 |
| formulae | `Record<string, string[]>` | 每个工作表的公式表达式列表 |
| TextUtf16 | `Record<string, string>` | 每个工作表的文本格式 |

## 导出方法

| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `exportCsv(result, fileName?)` | ExcelResult、可选文件名 | `void` | 下载首个工作表的 CSV |
| `exportXls(result, fileName?)` | ExcelResult、可选文件名 | `void` | 下载 XLS 工作簿 |
| `exportXlsx(result, fileName?)` | ExcelResult、可选文件名 | `void` | 下载 XLSX 工作簿 |
| `exportExcel(result, format, fileName?)` | ExcelResult、`'csv' \| 'xls' \| 'xlsx'`、可选文件名 | `void` | 通用导出入口 |

## 导入

```ts
import { readeExcel, asyncReadeExcel, readeXlsx, exportCsv, exportXls, exportXlsx } from 'dzs-ui/tools/excel'
```
