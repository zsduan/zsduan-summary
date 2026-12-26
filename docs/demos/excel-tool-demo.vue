<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import * as XLSX from 'xlsx'
import { demoAsset } from './demo-assets'
import { asyncReadeExcel, exportCsv, exportXls, exportXlsx, readeExcel, readeXlsx, type ExcelResult } from '../../src/tools/excel'

const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const output = ref('正在准备可运行的示例工作簿…')
const lastResult = ref<ExcelResult | null>(null)
const sampleUrl = demoAsset('excel-sample.xlsx')
const previewRows = computed(() => {
  const name = lastResult.value?.sheet_name[0]
  return name ? lastResult.value?.data[name]?.slice(0, 5) ?? [] : []
})
const htmlPreview = computed(() => {
  const name = lastResult.value?.sheet_name[0]
  return name ? lastResult.value?.html[name] ?? '' : ''
})

function chooseFile() { fileInput.value?.click() }
async function onFileChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) {
    selectedFile.value = file
    await readAlias()
  }
}
async function showResult(method: string, result: ExcelResult) {
  lastResult.value = result
  output.value = `${method}\n工作簿：${result.xlsxname}\n工作表：${result.sheet_name.join('、')}\n数据：${JSON.stringify(result.data, null, 2)}`
}
async function readByRef() {
  if (!selectedFile.value) return output.value = '请先选择本地 Excel 文件'
  await showResult('readeExcel：通过 Vue ref 获取 File', await readeExcel({ file: selectedFile.value }))
}
async function readById() {
  const file = document.querySelector<HTMLInputElement>('#excel-tool-file')?.files?.[0]
  if (!file) return output.value = '请先选择本地 Excel 文件'
  await showResult('readeExcel：通过 DOM id 获取 File', await readeExcel({ file }))
}
async function readStream() {
  if (!selectedFile.value) return output.value = '请先选择本地 Excel 文件'
  const streamBuffer = await selectedFile.value.arrayBuffer()
  await showResult('readeExcel：通过 File.arrayBuffer 文件流读取', await readeExcel({ file: streamBuffer }))
}
async function readUrl() {
  try { await showResult('readeExcel：通过网络 URL 读取', await readeExcel({ file: sampleUrl })) }
  catch (error) { output.value = error instanceof Error ? error.message : String(error) }
}
async function readPromise() {
  if (!selectedFile.value) return output.value = '请先选择本地 Excel 文件'
  await showResult('asyncReadeExcel：Promise 方式读取', await asyncReadeExcel({ file: selectedFile.value }))
}
async function readAlias() {
  if (!selectedFile.value) return output.value = '请先选择本地 Excel 文件'
  await showResult('readeXlsx：兼容方法名读取', await readeXlsx({ file: selectedFile.value }))
}
function download(format: 'csv' | 'xls' | 'xlsx') {
  if (!lastResult.value) { output.value = '请先读取工作簿，再选择导出格式'; return }
  if (format === 'csv') exportCsv(lastResult.value)
  if (format === 'xls') exportXls(lastResult.value)
  if (format === 'xlsx') exportXlsx(lastResult.value)
  output.value = `已导出为 ${format.toUpperCase()}`
}

onMounted(async () => {
  const sheet = XLSX.utils.aoa_to_sheet([['姓名', '年龄', '性别'], ['张三', 48, '男'], ['李四', 32, '女']])
  const book = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(book, sheet, 'Sheet1')
  const bytes = XLSX.write(book, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer
  selectedFile.value = new File([bytes], 'dzs-ui-示例.xlsx', { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
  const transfer = new DataTransfer()
  transfer.items.add(selectedFile.value)
  if (fileInput.value) fileInput.value.files = transfer.files
  output.value = '已准备 dzs-ui-示例.xlsx；可直接点击各方式读取，也可选择自己的 Excel 文件。'
  await showResult('默认示例工作簿已自动读取', await readeExcel({ file: selectedFile.value }))
})
</script>

<template>
  <div class="excel-tool-demo">
    <p class="excel-tool-demo__note">基于 xlsx 实现；下方默认生成一份本地示例工作簿，也可选择自己的 .xls / .xlsx 文件。</p>
    <div class="excel-tool-demo__picker"><el-button @click="chooseFile">选择 Excel 文件</el-button><span>{{ selectedFile?.name ?? '准备中' }}</span><input id="excel-tool-file" ref="fileInput" class="excel-tool-demo__hidden" type="file" accept=".xls,.xlsx" @change="onFileChange" /></div>
    <section><h3>通过 ref 读取文件</h3><el-button @click="readByRef">readeExcel（ref）</el-button></section>
    <section><h3>通过 id 读取文件</h3><el-button @click="readById">readeExcel（id）</el-button></section>
    <section><h3>通过文件流读取文件</h3><el-button @click="readStream">readeExcel（ArrayBuffer）</el-button></section>
    <section><h3>通过网络地址读取文件</h3><div class="excel-tool-demo__url"><el-input :model-value="sampleUrl" readonly /><el-button @click="readUrl">读取 URL</el-button></div></section>
    <section><h3>Promise 方式读取</h3><el-button @click="readPromise">asyncReadeExcel</el-button><span class="excel-tool-demo__hint">选择文件时会自动调用 readeXlsx 并更新下方数据与 HTML 预览。</span></section>
    <section><h3>导出与格式转换</h3><el-button-group><el-button @click="download('csv')">导出 CSV</el-button><el-button @click="download('xls')">导出 XLS</el-button><el-button @click="download('xlsx')">导出 XLSX</el-button></el-button-group></section>
    <pre class="excel-tool-demo__output" aria-live="polite">{{ output }}</pre>
    <section v-if="htmlPreview"><h3>readeExcel 返回的 HTML 预览</h3><div class="excel-tool-demo__html" v-html="htmlPreview" /></section>
    <table v-if="previewRows.length" class="excel-tool-demo__table"><tbody><tr v-for="(row, rowIndex) in previewRows" :key="rowIndex"><td v-for="(cell, key) in row" :key="String(key)">{{ cell }}</td></tr></tbody></table>
  </div>
</template>

<style scoped>
.excel-tool-demo { display: grid; gap: 16px; }
.excel-tool-demo__note { margin: 0; padding: 10px 12px; border-radius: 6px; color: var(--el-color-primary); background: var(--el-color-primary-light-9); }
.excel-tool-demo__picker,.excel-tool-demo__url { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.excel-tool-demo__hidden { position: fixed; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.excel-tool-demo section { display: grid; gap: 8px; }
.excel-tool-demo h3 { margin: 0; font-size: 15px; }
.excel-tool-demo section > .el-button { justify-self: start; }
.excel-tool-demo__hint { color: var(--el-text-color-secondary); font-size: 13px; }
.excel-tool-demo__output { max-height: 240px; overflow: auto; margin: 0; padding: 12px; border-radius: 6px; background: var(--el-fill-color-light); white-space: pre-wrap; overflow-wrap: anywhere; font: 12px/1.55 ui-monospace, Consolas, monospace; }
.excel-tool-demo__table { border-collapse: collapse; width: max-content; max-width: 100%; }
.excel-tool-demo__table td { padding: 7px 12px; border: 1px solid var(--el-border-color); }
.excel-tool-demo__html { max-width: 100%; overflow: auto; padding: 10px; border: 1px solid var(--el-border-color-lighter); border-radius: 6px; background: var(--el-bg-color); }
.excel-tool-demo__html :deep(table) { border-collapse: collapse; }
.excel-tool-demo__html :deep(td),.excel-tool-demo__html :deep(th) { padding: 7px 12px; border: 1px solid var(--el-border-color); }
</style>
