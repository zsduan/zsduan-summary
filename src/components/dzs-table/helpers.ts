import { defineComponent } from 'vue'
import type { PropType, VNodeChild } from 'vue'
import type { DzsTableRow, TableHeader } from './types'

// 返回 VNode，而非把 HTML 字符串插入 DOM。
export const TableRender = defineComponent({
  name: 'DzsTableRender',
  props: { content: { type: Function as PropType<() => VNodeChild>, required: true } },
  setup: (props) => () => props.content(),
})
export function cellValue(row: unknown, key = ''): unknown {
  if (row && typeof row === 'object' && Object.prototype.hasOwnProperty.call(row, key))
    return (row as DzsTableRow)[key]
  return key
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .reduce<unknown>((value, part) => {
      if (!part || ['__proto__', 'constructor', 'prototype'].includes(part)) return undefined
      return value && typeof value === 'object' && Object.prototype.hasOwnProperty.call(value, part)
        ? (value as DzsTableRow)[part]
        : undefined
    }, row)
}
export function columnId(column: TableHeader, index: number, parent = ''): string {
  return column.key ?? String(column.props?.prop ?? column.props?.columnKey ?? `${parent}column-${index}`)
}
export function filterColumns(columns: TableHeader[], hidden: ReadonlySet<string>, parent = ''): TableHeader[] {
  return columns.flatMap((column, index) => {
    const id = columnId(column, index, parent)
    if (hidden.has(id)) return []
    if (!column.children?.length) return [column]
    const children = filterColumns(column.children, hidden, id + '/')
    return children.length ? [{ ...column, children }] : []
  })
}
export function leafColumns(columns: TableHeader[]): TableHeader[] {
  return columns.flatMap((column) => (column.children?.length ? leafColumns(column.children) : [column]))
}
// 按需遍历，超出搜索上限后可立即停止，不创建扁平数组。
export function* walkRows(rows: DzsTableRow[], children: string): Generator<DzsTableRow> {
  for (const row of rows) {
    yield row
    if (Array.isArray(row[children])) yield* walkRows(row[children] as DzsTableRow[], children)
  }
}
export function exceedsSearchLimit(rows: DzsTableRow[], children: string) {
  if (rows.length > 200) return true
  let count = 0
  for (const _row of walkRows(rows, children)) if (++count > 200) return true
  return false
}

export function hiddenBySelection(columns: TableHeader[], keys: ReadonlySet<string>, prefix = '') {
  const hidden = new Set<string>()
  function visit(items: TableHeader[], parent = ''): boolean {
    let visible = false
    items.forEach((column, index) => {
      const id = columnId(column, index, parent)
      if (keys.has(id) || (column.children && visit(column.children, id + '/'))) visible = true
      else hidden.add(id)
    })
    return visible
  }
  visit(columns, prefix)
  return hidden
}
export function filterRows(rows: DzsTableRow[], key: string, query: string, children = 'children'): DzsTableRow[] {
  const keyword = query.trim().toLocaleLowerCase()
  if (!keyword || !key) return rows
  return rows.flatMap((row) => {
    if (
      String(cellValue(row, key) ?? '')
        .toLocaleLowerCase()
        .includes(keyword)
    )
      return [row]
    const nested = Array.isArray(row[children])
      ? filterRows(row[children] as DzsTableRow[], key, query, children)
      : []
    return nested.length ? [{ ...row, [children]: nested }] : []
  })
}
