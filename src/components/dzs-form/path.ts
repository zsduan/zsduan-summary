import type { DzsFormData, FormItemConfig } from './types'

import { deepClone } from '../../tools/deep-clone'

export function pathParts(path: string): string[] {
  const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.')
  if (!path || keys.some(key => !key || ['__proto__', 'prototype', 'constructor'].includes(key))) throw new Error(`无效的表单字段路径：${path}`)
  return keys
}
export function isRecord(value: unknown): value is DzsFormData {
  return value !== null && typeof value === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(value))
}
export const cloneValue = deepClone
export function getPath(data: unknown, path: string): unknown {
  const parts = pathParts(path)
  if (data && typeof data === 'object' && Object.prototype.hasOwnProperty.call(data, path)) return (data as DzsFormData)[path]
  let current: unknown = data
  for (const key of parts) {
    if (current === null || typeof current !== 'object') return undefined
    if (!Object.prototype.hasOwnProperty.call(current, key)) return undefined
    current = (current as DzsFormData)[key]
  }
  return current
}
export function setPath(data: DzsFormData, path: string, value: unknown) {
  const parts = pathParts(path)
  let current = data
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i]
    if (!isRecord(current[key]) && !Array.isArray(current[key])) current[key] = /^\d+$/.test(parts[i + 1]) ? [] : {}
    current = current[key] as DzsFormData
  }
  current[parts[parts.length - 1]] = cloneValue(value)
}
// 只复制编辑路径上的容器。父组件尚未回传上一次修改时，也要保留本地已经变化的分支。
export function snapshotChange(model: DzsFormData, previous: DzsFormData, path: string): DzsFormData {
  const parts = pathParts(path)
  function visit(value: unknown, old: unknown, depth: number): unknown {
    if (depth === parts.length ||
        !((isRecord(value) && isRecord(old)) || (Array.isArray(value) && Array.isArray(old)))) {
      return cloneValue(value)
    }
    const copy = (Array.isArray(value) ? value.slice() : { ...value }) as DzsFormData
    for (const key of Object.keys(copy)) {
      const before = (old as DzsFormData)[key]
      const current = copy[key]
      if (key === parts[depth]) copy[key] = visit(current, before, depth + 1)
      else copy[key] = sameValue(current, before) ? before : cloneValue(current)
    }
    return copy
  }
  return visit(model, previous, 0) as DzsFormData
}
export function deletePath(data: DzsFormData, path: string) {
  const parts = pathParts(path)
  let current: unknown = data
  for (const key of parts.slice(0, -1)) {
    if (current === null || typeof current !== 'object') return
    current = (current as DzsFormData)[key]
  }
  if (current !== null && typeof current === 'object') delete (current as DzsFormData)[parts[parts.length - 1]]
}
export function normalizeData(data: DzsFormData): DzsFormData {
  const result: DzsFormData = {}
  for (const [key, value] of Object.entries(data)) {
    const normalized = isRecord(value) ? normalizeData(value) : Array.isArray(value) ? value.map(item => isRecord(item) ? normalizeData(item) : cloneValue(item)) : cloneValue(value)
    const existing = getPath(result, key)
    setPath(result, key, isRecord(existing) && isRecord(normalized) ? mergeData(existing, normalized) : normalized)
  }
  return result
}
export function mergeData(target: DzsFormData, patch: DzsFormData): DzsFormData {
  const result = cloneValue(target)
  for (const [key, value] of Object.entries(normalizeData(patch))) {
    result[key] = isRecord(result[key]) && isRecord(value) ? mergeData(result[key], value) : cloneValue(value)
  }
  return result
}
export function defaultValue(item: FormItemConfig): unknown {
  if (item.defaultValue !== undefined) return cloneValue(item.defaultValue)
  if (['checkbox', 'uploadImg', 'uploadFile'].includes(item.type || '') || (item.type === 'select' && item.props?.multiple)) return []
  if (item.type === 'switch') return item.props?.inactiveValue ?? item.props?.['inactive-value'] ?? false
  if (item.type === 'number') return 0
  return ''
}
export function seedData(source: DzsFormData, items: FormItemConfig[]): DzsFormData {
  const result = normalizeData(source)
  for (const item of items) {
    if (!item.key || item.type === 'divider') continue
    if (getPath(result, item.key) === undefined) setPath(result, item.key, defaultValue(item))
  }
  return result
}
export function sameValue(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime()
  if (Array.isArray(a) && Array.isArray(b) && a.length !== b.length) return false
  if ((Array.isArray(a) && Array.isArray(b)) || (isRecord(a) && isRecord(b))) {
    const left = Object.keys(a), right = Object.keys(b)
    return left.length === right.length && left.every(key => Object.prototype.hasOwnProperty.call(b, key) && sameValue((a as DzsFormData)[key], (b as DzsFormData)[key]))
  }
  return false
}
export function itemHidden(item: FormItemConfig, model: DzsFormData) {
  return typeof item.isHidden === 'function' ? item.isHidden(model) : Boolean(item.isHidden)
}
