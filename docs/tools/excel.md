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
import { readExcel, exportCsv, exportXls, exportXlsx } from 'dzs-ui/tools/excel'

const byRef = await readExcel({ file: fileRef.value })
const byId = await readExcel({ file: document.querySelector('#excel-file')!.files![0] })
const byStream = await readExcel({ file: await file.arrayBuffer() })
// 文档站资源跟随部署子路径；业务项目可替换为自己的文件 URL。
const byUrl = await readExcel({ file: withBase('/demo/excel-sample.xlsx') })

exportCsv(byRef)
exportXls(byRef)
exportXlsx(byRef)
```

</template>
</DemoBlock>

## 读取方法

| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `readExcel({ file })` | `File`、`Blob`、`ArrayBuffer` 或 URL 字符串 | `Promise<ExcelResult>` | 主读取方法；所有格式都通过此方法处理 |
| ref 读取 | `fileRef.value`，类型为 `File` | `Promise<ExcelResult>` | 在 Vue 中从 ref 取得选中的 File，再传入 `readExcel` |
| id 读取 | `HTMLInputElement.files[0]` | `Promise<ExcelResult>` | 从 DOM 文件 input id 取得 File，再传入 `readExcel` |
| 文件流读取 | `await file.arrayBuffer()` | `Promise<ExcelResult>` | 传入 ArrayBuffer，适合已由其他逻辑读取的文件数据 |
| URL 读取 | 可访问的文件 URL 字符串 | `Promise<ExcelResult>` | 内部 fetch 文件；跨域地址需服务端允许 CORS |

ref 和 id 是获取浏览器 File 的方式，不是独立解析器；取得 File 后都调用 `readExcel`。

## 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| file | `File`、`Blob`、`ArrayBuffer` 或 URL 字符串 | 必填 |
| formats | 按需读取的格式数组，支持 `data`、`jsonData`、`html`、`csv`（兼容 `cvs`）、`formulae`、`TextUtf16` | 全部 |
| worker | 是否在 Web Worker 解析，环境不支持时回退到主线程 | 文件达到 5 MiB 时自动启用 |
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
| jsonData | `Record<string, unknown[][]>` | 包含表头的二维单元格数组，空值为 null |
| html | `Record<string, string>` | 每个工作表转换得到的 HTML 表格 |
| cvs | `Record<string, string>` | 每个工作表的 CSV 字符串 |
| formulae | `Record<string, string[]>` | 每个工作表的公式表达式列表 |
| TextUtf16 | `Record<string, string>` | 每个工作表的文本格式 |

只需要业务行时可用 `await readExcel({ file, formats: ['data'] })`。未选择的结果字段保留空对象。CSV 字符串仍通过 `result.cvs` 读取。导出请至少读取 `data` 或 `jsonData`。

默认导出优先使用 `jsonData`，保留原表头、列顺序和中间空行。如果要修改对象行再导出，请只读取 `data`。空工作表保留表名，HTML 结果为空字符串。

## 导出方法

| 方法 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| `exportCsv(result, fileName?)` | ExcelResult、可选文件名 | `void` | 下载首个工作表的 CSV |
| `exportXls(result, fileName?)` | ExcelResult、可选文件名 | `void` | 下载 XLS 工作簿 |
| `exportXlsx(result, fileName?)` | ExcelResult、可选文件名 | `void` | 下载 XLSX 工作簿 |
| `exportExcel(result, format, fileName?)` | ExcelResult、`'csv' \| 'xls' \| 'xlsx'`、可选文件名 | `void` | 通用导出入口 |

## 导入

```ts
import { readExcel, exportCsv, exportXls, exportXlsx } from 'dzs-ui/tools/excel'
```
