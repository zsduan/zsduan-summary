<script setup lang="ts">
import { computed } from 'vue'
import hljs from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'

const props = defineProps<{ source: string }>()
const highlighter = hljs.newInstance()
highlighter.registerLanguage('xml', xml)
highlighter.registerLanguage('javascript', javascript)
highlighter.registerLanguage('typescript', typescript)
const highlight = (source: string, language: string) => highlighter.highlight(source, { language, ignoreIllegals: true }).value
const highlighted = computed(() => props.source
  .split(/(<script\b[^>]*>[\s\S]*?<\/script\s*>)/gi)
  .map(part => {
    const script = part.match(/^(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)$/i)
    if (!script) return highlight(part, 'xml')
    const language = /\blang=["']tsx?["']/i.test(script[1]) ? 'typescript' : 'javascript'
    return highlight(script[1], 'xml') + highlight(script[2], language) + highlight(script[3], 'xml')
  }).join(''))
</script>

<template>
  <div class="language-vue live-code-source">
    <button type="button" class="copy" title="复制代码" aria-label="复制代码" />
    <span class="lang">vue</span>
    <pre><code v-html="highlighted" /></pre>
  </div>
</template>

<style scoped>
.live-code-source {
  --live-code-keyword: #d73a49;
  --live-code-string: #032f62;
  --live-code-attribute: #005cc5;
  --live-code-number: #005cc5;
  --live-code-title: #6f42c1;
  --live-code-comment: #6a737d;
}
:global(.dark) .live-code-source {
  --live-code-keyword: #c678dd;
  --live-code-string: #98c379;
  --live-code-attribute: #d19a66;
  --live-code-number: #d19a66;
  --live-code-title: #61afef;
  --live-code-comment: #9da5b4;
}
.live-code-source pre { margin: 0; overflow-x: auto; }
.live-code-source code { color: var(--vp-c-text-1); }
.live-code-source :deep(.hljs-keyword),
.live-code-source :deep(.hljs-name),
.live-code-source :deep(.hljs-tag) { color: var(--live-code-keyword); }
.live-code-source :deep(.hljs-string) { color: var(--live-code-string); }
.live-code-source :deep(.hljs-attr),
.live-code-source :deep(.hljs-attribute) { color: var(--live-code-attribute); }
.live-code-source :deep(.hljs-number),
.live-code-source :deep(.hljs-literal) { color: var(--live-code-number); }
.live-code-source :deep(.hljs-title),
.live-code-source :deep(.hljs-built_in) { color: var(--live-code-title); }
.live-code-source :deep(.hljs-comment) { color: var(--live-code-comment); }
</style>
