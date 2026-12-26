import type { Directive } from 'vue'

interface ElementStyles {
  inline: Partial<CSSStyleDeclaration>
  paddingTop: string
  paddingBottom: string
  borderTopWidth: string
  borderBottomWidth: string
  marginTop: string
  marginBottom: string
}
const originalStyles = new WeakMap<HTMLElement, ElementStyles>()

function setExpanded(el: HTMLElement, expanded: boolean) {
  if (!originalStyles.has(el)) {
    const computed = getComputedStyle(el)
    originalStyles.set(el, {
      inline: {
        height: el.style.height,
        overflow: el.style.overflow,
        transition: el.style.transition,
        boxSizing: el.style.boxSizing,
        paddingTop: el.style.paddingTop,
        paddingBottom: el.style.paddingBottom,
        borderTopWidth: el.style.borderTopWidth,
        borderBottomWidth: el.style.borderBottomWidth,
        marginTop: el.style.marginTop,
        marginBottom: el.style.marginBottom,
      },
      paddingTop: computed.paddingTop || el.style.paddingTop,
      paddingBottom: computed.paddingBottom || el.style.paddingBottom,
      borderTopWidth: computed.borderTopWidth || el.style.borderTopWidth,
      borderBottomWidth: computed.borderBottomWidth || el.style.borderBottomWidth,
      marginTop: computed.marginTop || el.style.marginTop,
      marginBottom: computed.marginBottom || el.style.marginBottom,
    })
  }
  const original = originalStyles.get(el)!
  el.style.overflow = 'hidden'
  el.style.boxSizing = 'border-box'
  el.style.transition = original.inline.transition || 'height 0.3s ease-in-out, padding 0.3s ease-in-out, border-width 0.3s ease-in-out, margin 0.3s ease-in-out'
  if (expanded) {
    el.style.paddingTop = original.paddingTop
    el.style.paddingBottom = original.paddingBottom
    el.style.borderTopWidth = original.borderTopWidth
    el.style.borderBottomWidth = original.borderBottomWidth
    el.style.marginTop = original.marginTop
    el.style.marginBottom = original.marginBottom
    el.style.height = `${el.scrollHeight + (Number.parseFloat(original.borderTopWidth) || 0) + (Number.parseFloat(original.borderBottomWidth) || 0)}px`
    return
  }
  el.style.height = '0px'
  el.style.paddingTop = '0px'
  el.style.paddingBottom = '0px'
  el.style.borderTopWidth = '0px'
  el.style.borderBottomWidth = '0px'
  el.style.marginTop = '0px'
  el.style.marginBottom = '0px'
}

export const autoExpandDirective: Directive<HTMLElement, boolean> = {
  mounted(el, binding) { setExpanded(el, Boolean(binding.value)) },
  updated(el, binding) {
    if (binding.value !== binding.oldValue || binding.value) setExpanded(el, Boolean(binding.value))
  },
  beforeUnmount(el) {
    const original = originalStyles.get(el)
    if (!original) return
    const inline = original.inline
    el.style.height = inline.height || ''
    el.style.overflow = inline.overflow || ''
    el.style.transition = inline.transition || ''
    el.style.boxSizing = inline.boxSizing || ''
    el.style.paddingTop = inline.paddingTop || ''
    el.style.paddingBottom = inline.paddingBottom || ''
    el.style.borderTopWidth = inline.borderTopWidth || ''
    el.style.borderBottomWidth = inline.borderBottomWidth || ''
    el.style.marginTop = inline.marginTop || ''
    el.style.marginBottom = inline.marginBottom || ''
    originalStyles.delete(el)
  },
}
