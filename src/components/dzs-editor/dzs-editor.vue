<template>
  <div class="dzs-editor" :class="{ 'dzs-editor--dark': dark }" :style="{ width: cssSize(width, '100%') }">
    <div v-if="show_save ?? showSave" class="dzs-editor__actions">
      <span>关闭实时保存后，点击保存同步内容</span>
      <label><input v-model="realtime" type="checkbox" :disabled="readonly" />实时保存</label>
      <button type="button" :disabled="readonly" @click="save">保存</button>
    </div>
    <p v-if="error" class="dzs-editor__error" role="alert">{{ error }}</p>
    <p v-else-if="!ready" class="dzs-editor__loading">编辑器加载中…</p>
    <textarea ref="target" :value="content" :placeholder="placeholder" :readonly="readonly" :style="{ minHeight: cssSize(height, '500px') }" aria-label="富文本编辑器" @input="onFallbackInput" />
    <input ref="wordInput" type="file" accept=".docx" hidden @change="onWordFile" />
    <p v-if="wordLoading" role="status">Word 文档转换中…</p>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Editor, RawEditorOptions } from 'tinymce'
import { cssSize, readContent, writeContent } from '../shared/content'
import { builtinPlugins, defaultToolbar, darkEditorContentStyle, editorContentStyle, imageDataUrl, loadTinyMCE, normalizeToolbar } from './runtime'
import type { DzsEditorExpose, DzsEditorProps } from './types'

defineOptions({ name: 'DzsEditor' })
const props = withDefaults(defineProps<DzsEditorProps>(), {
  height: 500, width: '100%', showSave: true, autoSave: true, placeholder: '请输入内容',
  options: () => ({}), readonly: false, dark: false, escapeQuotes: false, language: 'zh_CN',
  production_url: '', licenseKey: 'gpl',
})
const emit = defineEmits<{
  (event: 'update:modelValue' | 'update:value' | 'save' | 'change', value: string): void
  (event: 'ready', editor: Editor): void
  (event: 'error', error: Error): void
  (event: 'word-import', html: string, file: File): void
}>()
const content = ref(readContent(props.modelValue ?? props.value, props.escapeQuotes))
const target = ref<HTMLTextAreaElement>()
const wordInput = ref<HTMLInputElement>()
const realtime = ref(props.autoSave)
const ready = ref(false)
const error = ref('')
const wordLoading = ref(false)
let instance: Editor | undefined
let mounted = false
let generation = 0

function reportError(cause: unknown) {
  const failure = cause instanceof Error ? cause : new Error(String(cause))
  error.value = failure.message; emit('error', failure)
}
function getContent() { return instance?.getContent() ?? content.value }
function save() {
  content.value = getContent()
  const result = writeContent(content.value, props.escapeQuotes)
  emit('update:modelValue', result); emit('update:value', result); emit('save', result)
  return result
}
function onChange() {
  content.value = getContent()
  emit('change', writeContent(content.value, props.escapeQuotes))
  if (realtime.value) save()
}
function setContent(value: string) {
  content.value = readContent(value, props.escapeQuotes)
  if (instance && instance.getContent() !== content.value) instance.setContent(content.value)
}
function onFallbackInput(event: Event) {
  content.value = (event.target as HTMLTextAreaElement).value
  onChange()
}
function focus(atEnd = false) {
  if (!instance) return target.value?.focus()
  instance.focus()
  if (atEnd) { instance.selection.select(instance.getBody(), true); instance.selection.collapse(false) }
}
async function importWord(file: File) {
  if (!/\.docx$/i.test(file.name)) throw new Error('Word 导入仅支持真正的 .docx 文件，不支持改扩展名的 .doc 文件')
  wordLoading.value = true
  try {
    const mammoth = await import('mammoth/mammoth.browser')
    const result = await mammoth.convertToHtml({ arrayBuffer: await file.arrayBuffer() })
    if (!mounted) return result.value
    if (instance) instance.insertContent(result.value)
    else content.value += result.value
    onChange(); emit('word-import', result.value, file)
    return result.value
  } finally { if (mounted) wordLoading.value = false }
}
async function onWordFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) { try { await importWord(file) } catch (cause) { reportError(cause) } }
  input.value = ''
}
async function initEditor() {
  if (!mounted || !target.value) return
  const current = ++generation
  ready.value = false; error.value = ''
  if (instance) content.value = instance.getContent()
  instance?.remove(); instance = undefined
  try {
    const engine = await loadTinyMCE()
    if (!mounted || current !== generation || !target.value) return
    const options = props.options
    const plugins = props.plugins ?? options.plugins ?? builtinPlugins
    const pluginNames = (Array.isArray(plugins) ? plugins.join(' ') : plugins).split(/[ ,]+/)
      .filter(name => name && !['copy', 'cut', 'paste', 'contextmenu', 'print', 'hr', 'importword', 'help'].includes(name))
    const settings: RawEditorOptions = {
      skin: false, content_css: false, content_style: editorContentStyle,
      language: props.language, license_key: props.licenseKey,
      branding: false, promotion: false, menubar: true, toolbar_mode: 'sliding',
      autosave_interval: '20s', browser_spellcheck: true, paste_data_images: true,
      font_family_formats: '微软雅黑=Microsoft YaHei,Arial,sans-serif;宋体=SimSun,serif;Arial=arial,helvetica,sans-serif;Times New Roman=times new roman,times;',
      font_size_formats: '12px 14px 16px 18px 20px 24px 28px 32px 36px',
      ...options,
      ...(props.dark ? { theme: 'dzs-silver-dark', skin: false, content_css: false, content_style: `${darkEditorContentStyle}\n${options.content_style ?? ''}` } : {}),
      ...(props.production_url ? { base_url: `${props.production_url.replace(/\/$/, '')}/tinymce` } : {}),
      ...(props.languageUrl ? { language_url: props.languageUrl } : {}),
      target: target.value, height: props.height, width: '100%', readonly: props.readonly,
      placeholder: props.placeholder, plugins: pluginNames,
      toolbar: normalizeToolbar(props.toolbar ?? options.toolbar ?? defaultToolbar),
      images_upload_handler: props.uploadImage ? (blob, progress) => Promise.resolve(props.uploadImage!(blob.blob() as File, progress))
        : options.images_upload_handler ?? ((blob) => imageDataUrl(blob.blob())),
      save_onsavecallback: () => { save() },
      setup(editor) {
        editor.ui.registry.addButton('importword', { text: '导入 Word', onAction: () => wordInput.value?.click() })
        editor.ui.registry.addMenuItem('importword', { text: '导入 Word', onAction: () => wordInput.value?.click() })
        editor.ui.registry.addButton('print', { icon: 'print', tooltip: '打印', onAction: () => editor.getWin().print() })
        editor.ui.registry.addButton('hr', { text: '分隔线', onAction: () => editor.insertContent('<hr />') })
        editor.ui.registry.addButton('help', { icon: 'help', tooltip: '帮助', onAction: () => editor.windowManager.open({
          title: '编辑器帮助', body: { type: 'panel', items: [{ type: 'htmlpanel', html: '<p>Ctrl/Cmd + Z 撤销，Ctrl/Cmd + Y 重做，Ctrl/Cmd + S 保存。</p><p>支持本地图片、表格、源码编辑和 .docx 导入。</p>' }] }, buttons: [{ type: 'cancel', text: '关闭' }],
        }) })
        editor.on('init', () => {
          if (!mounted || current !== generation) { editor.remove(); return }
          instance = editor; editor.setContent(content.value); ready.value = true; emit('ready', editor)
        })
        editor.on('input change undo redo', onChange)
        options.setup?.(editor)
      },
    }
    const editors = await engine.init(settings)
    if (!mounted || current !== generation) editors.forEach(editor => editor.remove())
  } catch (cause) { if (mounted && current === generation) reportError(cause) }
}
watch(() => props.modelValue ?? props.value, value => {
  const next = readContent(value, props.escapeQuotes)
  if (next !== getContent()) setContent(next)
})
watch(() => props.autoSave, value => { realtime.value = value })
watch(() => props.readonly, value => instance?.mode.set(value ? 'readonly' : 'design'))
watch(() => [props.toolbar, props.plugins, props.options, props.height, props.language, props.dark], () => { if (mounted) void nextTick(initEditor) }, { deep: true })
onMounted(() => { mounted = true; void initEditor() })
onBeforeUnmount(() => { mounted = false; generation++; instance?.remove(); instance = undefined })
defineExpose<DzsEditorExpose>({ getContent, setContent, save, focus, getEditor: () => instance, importWord })
</script>
