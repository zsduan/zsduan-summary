<template>
  <div class="dzs-markdown" :class="[`dzs-markdown--${codeStyle}`, { 'is-dark': dark, 'is-preview': isPreview, 'is-streaming': aiStream }]" :style="{ width: cssSize(width, '100%'), height: cssSize(height), fontSize }">
    <component
      :is="markdownEditor" v-if="markdownEditor" ref="editorRef" v-bind="editorOptions"
      :model-value="content" :placeholder="placeholder" :toolbars="toolbarOptions"
      :code-style="codeStyle" :ishljs="ishljs" :font-size="fontSize"
      :preview-background="dark ? '#1f2329' : previewBackground" :toolbars-flag="!isPreview"
      :subfield="!isPreview && options.subfield !== false" :default-open="isPreview ? 'preview' : options.defaultOpen"
      :editable="!isPreview && options.editable !== false"
      :navigation="!isPreview && (navigation ?? options.navigation === true)"
      @update:model-value="updateContent" @change="onChange" @save="save" @img-add="onImageAdd"
    />
    <div v-else class="dzs-markdown__fallback"><p v-if="error" role="alert">{{ error }}</p><p v-else>Markdown 加载中…</p><textarea :value="content" :readonly="isPreview" :placeholder="placeholder" @input="updateContent(($event.target as HTMLTextAreaElement).value)" /></div>
    <p v-if="imageError" class="dzs-markdown__error" role="alert">{{ imageError }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, markRaw, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import type { Component } from 'vue'
import { cssSize, readContent, writeContent } from '../shared/content'
import type { DzsMarkdownExpose, DzsMarkdownInstance, DzsMarkdownProps } from './types'

defineOptions({ name: 'DzsMarkdown' })
const props = withDefaults(defineProps<DzsMarkdownProps>(), {
  height: 'auto', width: '100%', placeholder: '请输入…', codeStyle: 'dark', fontSize: '14px',
  ishljs: true, isPreview: false, dark: false, navigation: undefined, previewBackground: '#ffffff', markdownOption: () => ({}),
  options: () => ({}), aiStream: false, streamList: () => [], typingSpeed: 16, escapeQuotes: false,
})
const emit = defineEmits<{
  (event: 'update:modelValue' | 'update:value' | 'save' | 'sava' | 'onSave' | 'stream-end', value: string): void
  (event: 'change', value: string, html?: string): void
  (event: 'img-add', position: number, file: File): void
  (event: 'ready', editor: DzsMarkdownInstance | undefined): void
  (event: 'error', error: Error): void
}>()
const editorRef = ref<DzsMarkdownInstance>()
const markdownEditor = shallowRef<Component>()
const content = ref(readContent(props.modelValue ?? props.value, props.escapeQuotes))
const error = ref('')
const imageError = ref('')
const toolbarOptions = computed(() => ({
  bold: true, italic: true, header: true, underline: true, strikethrough: true, mark: true,
  superscript: true, subscript: true, quote: true, ol: true, ul: true, link: true, imagelink: true,
  code: true, table: true, fullscreen: true, readmodel: true, htmlcode: true, help: true,
  undo: true, redo: true, trash: true, save: true, navigation: true,
  alignleft: true, aligncenter: true, alignright: true, subfield: true, preview: true,
  ...props.markdownOption,
}))
const editorOptions = computed(() => ({
  externalLink: { markdown_css: false, hljs_js: false, hljs_css: false, hljs_lang: () => '', katex_js: false, katex_css: false },
  autofocus: false, ...props.options,
  ...(props.dark ? { toolbarsBackground: '#262a32', editorBackground: '#1f2329' } : {}),
}))
let mounted = false
let timer: ReturnType<typeof setTimeout> | undefined
let chunkIndex = 0
let charIndex = 0
let ended = false

function updateContent(value: string, html?: string) {
  if (value === content.value) return
  content.value = value
  const result = writeContent(value, props.escapeQuotes)
  emit('update:modelValue', result); emit('update:value', result)
  emit('change', result, html)
}
function onChange(value: string, html?: string) {
  updateContent(value, html)
}
function save() {
  const result = writeContent(content.value, props.escapeQuotes)
  emit('update:modelValue', result); emit('update:value', result)
  emit('save', result); emit('sava', result); emit('onSave', result)
  return result
}
function insertImage(position: number, url: string) { editorRef.value?.$img2Url(position, url) }
async function onImageAdd(position: number, file: File) {
  emit('img-add', position, file)
  if (!props.uploadImage) return
  try { insertImage(position, await props.uploadImage(file, position)) }
  catch (cause) { imageError.value = cause instanceof Error ? cause.message : String(cause); emit('error', new Error(imageError.value)) }
}
function resetStream() {
  clearTimeout(timer); timer = undefined; chunkIndex = charIndex = 0; ended = false
  updateContent('')
}
function pump() {
  timer = undefined
  if (!mounted || !props.aiStream || ended) return
  const chunk = props.streamList[chunkIndex]
  if (!chunk) return
  const message = chunk.message || ''
  if (charIndex < message.length) {
    const character = Array.from(message.slice(charIndex))[0]
    charIndex += character.length
    updateContent(content.value + character)
  } else {
    chunkIndex++; charIndex = 0
    if (chunk.end || chunk.isEnd) { ended = true; emit('stream-end', content.value); return }
  }
  timer = setTimeout(pump, Math.max(0, props.typingSpeed))
}
watch(() => props.modelValue ?? props.value, value => { content.value = readContent(value, props.escapeQuotes) })
watch(() => props.streamList, (value, previous) => {
  if (!value.length || (previous && value.length < previous.length)) resetStream()
  if (mounted && props.aiStream && !timer && !ended) pump()
}, { deep: true })
watch(() => props.aiStream, enabled => {
  if (!enabled) { clearTimeout(timer); timer = undefined }
  else if (!timer) pump()
})
onMounted(async () => {
  mounted = true
  if (props.aiStream) pump()
  try {
    const { loadMarkdown } = await import('./runtime')
    const editor = await loadMarkdown()
    if (!mounted) return
    markdownEditor.value = markRaw(editor)
  } catch (cause) {
    if (!mounted) return
    error.value = cause instanceof Error ? cause.message : String(cause)
    emit('error', new Error(error.value))
  }
})
watch(editorRef, instance => { if (instance) emit('ready', instance) })
onBeforeUnmount(() => { mounted = false; clearTimeout(timer) })
defineExpose<DzsMarkdownExpose>({ editorRef, getContent: () => content.value, setContent: updateContent, save, insertImage, resetStream })
</script>
