export interface GroupSortOptions<T> {
  list: readonly T[]
  key?: keyof T
  type?: 'group' | 'sort'
  order?: 'asc' | 'desc'
  compare?: (a: T, b: T) => number
}

/** 对数组按字段分组，或返回按字段/比较函数排序后的新数组。 */
export function groupSort<T>(options: GroupSortOptions<T>): T[] | Map<unknown, T[]> {
  const { list, key, type = 'sort', order = 'asc', compare } = options
  if (!Array.isArray(list)) throw new TypeError('list 必须是数组')
  if (type === 'group') {
    if (key === undefined) throw new TypeError('分组时必须提供 key')
    const groups = new Map<unknown, T[]>()
    for (const item of list) {
      const value = item == null ? undefined : item[key]
      const group = groups.get(value) ?? []
      group.push(item)
      groups.set(value, group)
    }
    return groups
  }
  if (type !== 'sort') throw new TypeError('type 仅支持 group 或 sort')
  const direction = order === 'desc' ? -1 : 1
  return [...list].sort((a, b) => {
    if (compare) return compare(a, b) * direction
    const left = key === undefined ? a : a?.[key]
    const right = key === undefined ? b : b?.[key]
    if (left === right) return 0
    if (left == null) return -direction
    if (right == null) return direction
    return (left < right ? -1 : 1) * direction
  })
}

export default groupSort
