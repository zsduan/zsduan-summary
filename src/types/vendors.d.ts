declare module 'tinymce/plugins/*'
declare module 'tinymce/themes/silver'
declare module 'tinymce/icons/default'
declare module 'tinymce/models/dom'
declare module 'mammoth/mammoth.browser' {
  export { convertToHtml } from 'mammoth'
}
declare module 'mavon-editor/dist/katex/katex.min.js' {
  const katex: { renderToString(value: string, options?: Record<string, unknown>): string }
  export default katex
}
