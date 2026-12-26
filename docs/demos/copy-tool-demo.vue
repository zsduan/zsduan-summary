<script setup lang="ts">
import { ref } from 'vue'
import copy from '../../src/tools/copy'
import { demoAsset } from './demo-assets'

const text = ref('https://github.com/zsduan/zsduan-summary')
const html = ref('<h2>hello world</h2><p>复制 HTML 后可粘贴到下方区域</p>')
const pasteHtml = ref<HTMLElement | null>(null)
const imageUrl = demoAsset('tool-image.svg')
const status = ref('输入或修改内容，再点击对应复制按钮；也可以在两个区域中粘贴验证。')
async function copyText() { status.value = await copy(text.value) ? '文本已复制，可以粘贴验证。' : '文本复制失败。' }
async function copyHtml() { status.value = await copy({ text: html.value, type: 'html' }) ? 'HTML 已复制，可以粘贴到下方区域验证格式。' : 'HTML 复制失败，请使用 localhost/HTTPS 和支持 Clipboard API 的浏览器。' }
async function copyImage() { status.value = await copy({ text: imageUrl, type: 'image' }) ? '图片已复制，可以粘贴到下方区域。' : '图片复制失败，请使用 localhost/HTTPS 和支持 Clipboard API 的浏览器。' }
</script>

<template>
  <div class="copy-tool-demo">
    <section><h3>基础用法：复制文本</h3><div class="copy-tool-demo__row"><el-input v-model="text" /><el-button type="primary" @click="copyText">复制文本</el-button></div></section>
    <section><h3>复制 HTML</h3><div class="copy-tool-demo__row"><el-input v-model="html" /><el-button @click="copyHtml">复制 HTML</el-button></div><div ref="pasteHtml" class="copy-tool-demo__paste" contenteditable="true" aria-label="HTML 粘贴预览">粘贴到这里，查看 HTML 是否保留格式</div></section>
    <section><h3>复制图片</h3><div class="copy-tool-demo__image-row"><img :src="imageUrl" alt="图片复制示例"><el-button @click="copyImage">复制图片</el-button></div><div class="copy-tool-demo__paste copy-tool-demo__paste--image" contenteditable="true" aria-label="图片粘贴预览">点击后在此处粘贴图片</div></section>
    <p class="copy-tool-demo__status" aria-live="polite">{{ status }}</p>
  </div>
</template>

<style scoped>
.copy-tool-demo { display: grid; gap: 22px; }
.copy-tool-demo section { display: grid; gap: 10px; }
.copy-tool-demo h3 { margin: 0; font-size: 16px; }
.copy-tool-demo__row { display: flex; gap: 10px; }
.copy-tool-demo__row .el-input { min-width: 0; }
.copy-tool-demo__paste { min-height: 110px; padding: 12px; border: 1px dashed var(--el-border-color); border-radius: 6px; }
.copy-tool-demo__paste:focus { outline: 2px solid var(--el-color-primary-light-5); }
.copy-tool-demo__image-row { display: flex; gap: 14px; align-items: center; }
.copy-tool-demo__image-row img { width: 180px; height: 95px; object-fit: cover; border: 1px solid var(--el-border-color-lighter); border-radius: 6px; }
.copy-tool-demo__paste--image { min-height: 150px; }
.copy-tool-demo__status { margin: 0; padding: 10px 12px; background: var(--el-fill-color-light); border-radius: 6px; color: var(--el-text-color-secondary); }
@media (max-width: 600px) { .copy-tool-demo__row { flex-direction: column; } }
</style>
