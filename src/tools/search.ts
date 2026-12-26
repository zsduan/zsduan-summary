export interface SearchOptions<T> {
  data: readonly T[]
  keyword: string
  key?: keyof T
  childrenKey?: keyof T
  exact?: boolean
  caseSensitive?: boolean
}

/** 在对象数组或树形数据中按字段/文本查找；保留命中节点的原始子节点。 */
export function search<T>(options: SearchOptions<T>): T[] {
  const { data, keyword, key, childrenKey, exact = false, caseSensitive = false } = options
  if (!Array.isArray(data)) throw new TypeError('data 必须是数组')
  if (typeof keyword !== 'string') throw new TypeError('keyword 必须是字符串')
  if (!keyword) return [...data]
  const needle = caseSensitive ? keyword : keyword.toLocaleLowerCase()
  const matches = (value: unknown) => {
    const text = String(value ?? '')
    const candidate = caseSensitive ? text : text.toLocaleLowerCase()
    return exact ? candidate === needle : candidate.includes(needle)
  }
  const output: T[] = []
  const visit = (items: readonly T[]) => {
    for (const item of items) {
      const record = item as Record<PropertyKey, unknown>
      const childValue = childrenKey === undefined ? undefined : record[childrenKey]
      const ownMatch = key !== undefined
        ? matches(record[key])
        : Object.entries(record).some(([field, value]) => field !== String(childrenKey) && matches(value))
      if (ownMatch) output.push(item)
      else if (childrenKey !== undefined && Array.isArray(childValue)) visit(childValue as T[])
    }
  }
  visit(data)
  return output
}

export default search
