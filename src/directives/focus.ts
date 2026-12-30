import type { Directive } from 'vue'

function focus(el: HTMLElement) {
  const target = el.matches('input, textarea, select, button, [tabindex], [contenteditable]')
    ? el
    : (el.querySelector<HTMLElement>('input:not([type="hidden"]), textarea, select, [contenteditable]') ?? el)
  target.focus()
}

export const focusDirective: Directive<HTMLElement, boolean | undefined> = {
  mounted(el, { value }) {
    if (value !== false) focus(el)
  },
  updated(el, { value, oldValue }) {
    if (value !== false && oldValue === false) focus(el)
  },
}
