import type { ComponentPublicInstance, Ref } from 'vue'

export interface MarkdownStreamChunk {
  message?: string
  end?: boolean
  isEnd?: boolean
}

export interface DzsMarkdownProps {
  modelValue?: string
  value?: string
  height?: string | number
  width?: string | number
  placeholder?: string
  codeStyle?: 'dark' | 'github' | 'atom-one-dark' | 'atom-one-light'
  fontSize?: string
  ishljs?: boolean
  isPreview?: boolean
  /** 编辑、预览、工具栏与目录使用暗色配色。 */
  dark?: boolean
  /** 初始展开编辑器内的导航目录；默认关闭，优先于 options.navigation。 */
  navigation?: boolean
  previewBackground?: string
  markdownOption?: Record<string, boolean>
  options?: Record<string, unknown>
  aiStream?: boolean
  streamList?: MarkdownStreamChunk[]
  typingSpeed?: number
  escapeQuotes?: boolean
  uploadImage?: (file: File, position: number) => string | Promise<string>
}

export interface DzsMarkdownInstance extends ComponentPublicInstance {
  $img2Url(position: number, url: string): void
}

export interface DzsMarkdownExpose {
  editorRef: Ref<DzsMarkdownInstance | undefined>
  getContent(): string
  setContent(value: string): void
  save(): string
  insertImage(position: number, url: string): void
  resetStream(): void
}
