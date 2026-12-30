import { isVNode, Text as VueText, type Directive, type VNode } from 'vue'
import type { DzsHighlightBinding } from './types'

interface Replacement {
  original: Text
  nodes: Node[]
}
interface HighlightState {
  keyword: string
  changes: Replacement[]
  marks: HTMLElement[]
}
const states = new WeakMap<HTMLElement, HighlightState>()

// 模板编译后，纯文本也可能是一个单独的文本 VNode。
function singleTextChild({ children }: VNode) {
  if (!Array.isArray(children) || children.length !== 1) return
  const child = children[0]
  if (isVNode(child) && child.type === VueText && child.key == null) return child.children
}

// 在 Vue 更新前放回原来的文本节点，保留插值、子组件和事件的绑定。
function restore(el: HTMLElement) {
  const state = states.get(el)
  if (!state) return
  for (const { original, nodes } of state.changes) {
    nodes[0].parentNode?.insertBefore(original, nodes[0])
    for (const node of nodes) node.parentNode?.removeChild(node)
  }
  states.delete(el)
}

function highlight(el: HTMLElement, value: DzsHighlightBinding) {
  const options = typeof value === 'string' ? { title: value } : value
  const keyword = options?.title
  if (typeof keyword !== 'string' || !keyword) return restore(el)
  const background = options.background ?? ''
  const state = states.get(el)
  if (state?.keyword === keyword) {
    for (const mark of state.marks) mark.style.backgroundColor = background
    return
  }
  restore(el)
  const pattern = new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
  const walker = document.createTreeWalker(el)
  const changes: Replacement[] = []
  const marks: HTMLElement[] = []
  for (let current = walker.nextNode(); current; current = walker.nextNode()) {
    if (current.nodeType !== Node.TEXT_NODE) continue
    if (current.parentElement?.closest('script, style, textarea, mark, [contenteditable], .dzs-watermark'))
      continue
    const node = current as Text
    const nodes: Node[] = []
    let cursor = 0
    for (const match of node.data.matchAll(pattern)) {
      const index = match.index!
      if (index > cursor) nodes.push(document.createTextNode(node.data.slice(cursor, index)))
      const mark = document.createElement('mark')
      mark.className = 'dzs-highlight'
      if (background) mark.style.backgroundColor = background
      mark.textContent = match[0]
      marks.push(mark)
      nodes.push(mark)
      cursor = index + match[0].length
    }
    if (!nodes.length) continue
    if (cursor < node.length) nodes.push(document.createTextNode(node.data.slice(cursor)))
    changes.push({ original: node, nodes })
  }
  for (const { original, nodes } of changes) original.replaceWith(...nodes)
  states.set(el, { keyword, changes, marks })
}

export const highlightDirective: Directive<HTMLElement, DzsHighlightBinding> = {
  deep: true,
  mounted(el, { value }) {
    highlight(el, value)
  },
  beforeUpdate(el, _binding, vnode, previous) {
    if (typeof vnode.children === 'string' && vnode.children === previous?.children) return
    const text = singleTextChild(vnode)
    if (typeof text === 'string' && previous && text === singleTextChild(previous)) return
    restore(el)
  },
  updated(el, { value }) {
    highlight(el, value)
  },
  beforeUnmount: restore,
}
