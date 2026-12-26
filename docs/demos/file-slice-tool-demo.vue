<script setup lang="ts">
import { ref } from 'vue'
import type { UploadFile } from 'element-plus'
import { fileSliceMerge, type FileChunk, type MergeResult, type SliceResult } from '../../src/tools/file-slice'

const chunkSize = ref(1024 * 1024)
const useMd5 = ref(true)
const chunks = ref<FileChunk[]>([])
const mergeFiles = ref<File[]>([])
const merged = ref<MergeResult | null>(null)
const sourceName = ref('')
const status = ref('选择任意文件后可切片；也可直接选多个分片文件进行合并。')

async function sliceFile(file?: File) {
  if (!file) return
  sourceName.value = file.name
  try {
    const result = await fileSliceMerge({ file, type: 'slice', chunkSize: Math.max(1, chunkSize.value), md5: useMd5.value }) as SliceResult
    chunks.value = result.list
    mergeFiles.value = result.list.map(part => new File([part.file], part.filename))
    merged.value = null
    status.value = `${file.name} · ${(file.size / 1024).toFixed(2)} KB · ${result.list.length} 个分片${result.md5 ? ` · MD5 ${result.md5}` : ''}`
  } catch (error) { status.value = error instanceof Error ? error.message : String(error) }
}
function onSliceChange(file: UploadFile) { void sliceFile(file.raw) }
function onMergeChange(file: UploadFile) {
  if (file.raw) { mergeFiles.value.push(file.raw); status.value = `已加入分片：${file.name}` }
}

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = name
  anchor.click()
  URL.revokeObjectURL(url)
}
function downloadChunk(chunk: FileChunk) { download(chunk.file, chunk.filename) }
function downloadAllChunks() { chunks.value.forEach(downloadChunk) }
async function mergeSelected() {
  try {
    if (!mergeFiles.value.length) { status.value = '请先选择或生成分片'; return }
    merged.value = await fileSliceMerge({ file: mergeFiles.value, type: 'merge', fileName: sourceName.value || undefined, sort: true }) as MergeResult
    status.value = `合并完成：${merged.value.filename} · ${(merged.value.file.size / 1024).toFixed(2)} KB`
  } catch (error) { status.value = error instanceof Error ? error.message : String(error) }
}
</script>

<template>
  <div class="file-slice-demo">
    <section>
      <h3>切片</h3>
      <div class="file-slice-demo__controls"><el-upload :auto-upload="false" :show-file-list="false" :limit="1" accept="*/*" @change="onSliceChange"><el-button type="primary">选择文件并切片</el-button></el-upload><label>每片大小（字节）<el-input-number v-model="chunkSize" :min="1" :step="1024" /></label><el-checkbox v-model="useMd5">计算 MD5</el-checkbox><el-button :disabled="!chunks.length" @click="downloadAllChunks">下载全部分片</el-button></div>
      <div class="file-slice-demo__status">{{ status }}</div>
      <div v-if="chunks.length" class="file-slice-demo__chunks"><div v-for="part in chunks" :key="part.sort" class="file-slice-demo__chunk"><div><strong>{{ part.filename }}</strong><small>{{ (part.file.size / 1024).toFixed(2) }} KB · {{ part.md5 || '未计算 MD5' }}</small></div><el-button text type="primary" @click="downloadChunk(part)">下载分片</el-button></div></div>
    </section>
    <section>
      <h3>合并</h3>
      <div class="file-slice-demo__controls"><el-upload :auto-upload="false" :show-file-list="false" multiple accept="*/*" @change="onMergeChange"><el-button>选择分片文件</el-button></el-upload><el-button type="primary" :disabled="!mergeFiles.length" @click="mergeSelected">合并分片</el-button><el-button v-if="merged" @click="download(merged.file, merged.filename)">下载合并文件</el-button></div>
      <p v-if="mergeFiles.length" class="file-slice-demo__hint">待合并 {{ mergeFiles.length }} 个分片：{{ mergeFiles.map(file => file.name).join('、') }}</p>
    </section>
  </div>
</template>

<style scoped>
.file-slice-demo { display: grid; gap: 24px; }
.file-slice-demo section { display: grid; gap: 12px; }
.file-slice-demo h3 { margin: 0; font-size: 16px; }
.file-slice-demo__controls { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.file-slice-demo__controls label { display: inline-flex; align-items: center; gap: 8px; }
.file-slice-demo__status,.file-slice-demo__hint { margin: 0; padding: 10px 12px; border-radius: 6px; background: var(--el-fill-color-light); color: var(--el-text-color-regular); font-size: 13px; overflow-wrap: anywhere; }
.file-slice-demo__chunks { display: grid; gap: 8px; }
.file-slice-demo__chunk { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 12px; border: 1px solid var(--el-border-color-lighter); border-radius: 6px; }
.file-slice-demo__chunk div { display: grid; gap: 4px; min-width: 0; overflow-wrap: anywhere; }
.file-slice-demo__chunk small { color: var(--el-text-color-secondary); }
</style>
