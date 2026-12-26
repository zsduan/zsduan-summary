import { defineComponent } from 'vue'
import type { PropType, VNodeChild } from 'vue'
import type { DzsTableRow, TableHeader } from './types'

// 返回 VNode，而非把 HTML 字符串插入 DOM。
export const TableRender = defineComponent({
  name: 'DzsTableRender',
  props: { content: { type: Function as PropType<() => VNodeChild>, required: true } },
  setup: props => () => props.content(),
})
export function cellValue(row: unknown, key = ''): unknown {
  if (row && typeof row === 'object' && Object.prototype.hasOwnProperty.call(row, key)) return (row as DzsTableRow)[key]
  return key.replace(/\[(\d+)\]/g, '.$1').split('.').reduce<unknown>((value, part) => {
    if (!part || ['__proto__', 'constructor', 'prototype'].includes(part)) return undefined
    return value && typeof value === 'object' && Object.prototype.hasOwnProperty.call(value, part) ? (value as DzsTableRow)[part] : undefined
  }, row)
}
export function columnId(column: TableHeader, index: number): string { return column.key ?? String(column.props?.prop ?? column.props?.columnKey ?? `column-${index}`) }
export function filterColumns(columns: TableHeader[], hidden: ReadonlySet<string>): TableHeader[] {
  return columns.flatMap((column, index) => {
    if (hidden.has(columnId(column, index))) return []
    if (!column.children?.length) return [column]
    const children = filterColumns(column.children, hidden)
    return children.length ? [{ ...column, children }] : []
  })
}
export function leafColumns(columns: TableHeader[]): TableHeader[] { return columns.flatMap(column => column.children?.length ? leafColumns(column.children) : [column]) }
export function flattenRows(rows: DzsTableRow[], children = 'children'): DzsTableRow[] {
  return rows.flatMap(row => [row, ...(Array.isArray(row[children]) ? flattenRows(row[children] as DzsTableRow[], children) : [])])
}
export function filterRows(rows: DzsTableRow[], key: string, query: string, children = 'children'): DzsTableRow[] {
  const keyword = query.trim().toLocaleLowerCase()
  if (!keyword || !key) return rows
  return rows.flatMap(row => {
    if (String(cellValue(row, key) ?? '').toLocaleLowerCase().includes(keyword)) return [row]
    const nested = Array.isArray(row[children]) ? filterRows(row[children] as DzsTableRow[], key, query, children) : []
    return nested.length ? [{ ...row, [children]: nested }] : []
  })
}
