import type { Editor, RawEditorOptions } from 'tinymce'

export interface DzsEditorProps {
  modelValue?: string
  value?: string
  height?: number | string
  width?: number | string
  showSave?: boolean
  /** 兼容 Vue 2 原组件。 */
  show_save?: boolean
  autoSave?: boolean
  placeholder?: string
  plugins?: string | string[]
  toolbar?: string | string[]
  options?: RawEditorOptions
  readonly?: boolean
  /** 使用本地暗色皮肤；支持动态切换，切换时保留当前内容。 */
  dark?: boolean
  escapeQuotes?: boolean
  language?: string
  languageUrl?: string
  /** 仅在需要外部本地静态资源时使用，兼容原组件。 */
  production_url?: string
  /** TinyMCE 自托管开源模式默认 gpl，不是 Tiny Cloud API key。 */
  licenseKey?: string
  uploadImage?: (file: File, progress: (percentage: number) => void) => string | Promise<string>
}

export interface DzsEditorExpose {
  getContent(): string
  setContent(value: string): void
  save(): string
  focus(atEnd?: boolean): void
  getEditor(): Editor | undefined
  importWord(file: File): Promise<string>
}
