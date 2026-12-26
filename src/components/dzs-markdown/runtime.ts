import type { Component } from 'vue'
import katexCss from 'mavon-editor/dist/katex/katex.min.css?inline'

let pending: Promise<Component> | undefined
export function loadMarkdown(): Promise<Component> {
  if (pending) return pending
  pending = (async () => {
    const [module, highlight, katex] = await Promise.all([
      import('mavon-editor'), import('highlight.js/lib/common'), import('mavon-editor/dist/katex/katex.min.js'),
    ])
    const globals = window as Window & { hljs?: unknown; katex?: unknown }
    if (!globals.hljs) globals.hljs = {
      getLanguage: highlight.default.getLanguage,
      highlight: (language: string, code: string) => highlight.default.highlight(code, { language, ignoreIllegals: true }),
      highlightAuto: highlight.default.highlightAuto,
      highlightBlock: highlight.default.highlightElement,
    }
    if (!globals.katex) globals.katex = katex.default
    if (!document.getElementById('dzs-markdown-katex')) {
      const style = document.createElement('style')
      style.id = 'dzs-markdown-katex'; style.textContent = katexCss; document.head.appendChild(style)
    }
    return module.default.mavonEditor
  })().catch(error => { pending = undefined; throw error })
  return pending
}
