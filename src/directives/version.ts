import type { Directive, DirectiveBinding, Plugin } from 'vue'
import type { DzsVersionControlOptions, DzsVersionSuffixRule } from './types'

const DEFAULT_SUFFIX_RULES: DzsVersionSuffixRule[] = [
  { name: 'dev', desc: '开发版', isHide: true },
  { name: 'alpha', desc: '内测版', isHide: true },
  { name: 'beta', desc: '测试版' },
  { name: 'rc', desc: '预发布' },
]

function parseVersion(value: string, rules: DzsVersionSuffixRule[]) {
  const version = String(value ?? '').trim().replace(/^v/i, '')
  const main = (version.match(/^\d+(?:\.\d+)*/) || ['0']).at(0)!.split('.').map(part => Number.parseInt(part, 10) || 0)
  while (main.length < 3) main.push(0)
  const suffix = rules.find(rule => new RegExp(`(?:^|[._-])${rule.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:[._-]|$)`, 'i').test(version))
  return { main, suffix }
}

function compareMain(a: number[], b: number[]) {
  for (let index = 0; index < Math.max(a.length, b.length); index++) {
    const delta = (a[index] ?? 0) - (b[index] ?? 0)
    if (delta) return Math.sign(delta)
  }
  return 0
}

function shouldShow(required: string, options: DzsVersionControlOptions) {
  if (options.isDev || !required) return true
  const rules = options.suffixRules ?? DEFAULT_SUFFIX_RULES
  const parsed = parseVersion(required, rules)
  if (parsed.suffix?.isHide) return false
  return compareMain(parseVersion(options.currentVersion ?? '1.0.0', rules).main, parsed.main) >= 0
}

const visibility = new WeakMap<HTMLElement, { display: string; visibility: string }>()
function applyVersion(el: HTMLElement, required: string, options: DzsVersionControlOptions) {
  if (!visibility.has(el)) visibility.set(el, { display: el.style.display, visibility: el.style.visibility })
  const original = visibility.get(el)!
  const show = shouldShow(required, options)
  el.style.display = show ? original.display : 'none'
  el.style.visibility = show ? original.visibility : 'hidden'
}

export function createVersionDirective(options: DzsVersionControlOptions = {}): Directive<HTMLElement, string> {
  const apply = (el: HTMLElement, binding: DirectiveBinding<string>) => applyVersion(el, binding.value, options)
  return {
    mounted: apply,
    updated(el, binding) { if (binding.value !== binding.oldValue) apply(el, binding) },
    beforeUnmount(el) { visibility.delete(el) },
  }
}

export function createVersionControlPlugin(options: DzsVersionControlOptions = {}): Plugin {
  return { install(app) { app.directive('version', createVersionDirective(options)) } }
}

export function initNativeVersionControl(options: DzsVersionControlOptions = {}, root?: ParentNode) {
  const target = root ?? (typeof document === 'undefined' ? undefined : document)
  if (!target) return
  const config = { currentVersion: '1.0.0', suffixRules: DEFAULT_SUFFIX_RULES, ...options }
  target.querySelectorAll<HTMLElement>('[data-version]').forEach(el => applyVersion(el, el.dataset.version ?? '', config))
}

export const versionDirective = createVersionDirective()
export { DEFAULT_SUFFIX_RULES }
