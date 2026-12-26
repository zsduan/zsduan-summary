export interface TableDemoRow extends Record<string, unknown> {
  id: number
  name: string
  profile: { city: string }
  department: string
  amount: number
  enabled: boolean
  selectable: boolean
  nodes?: TableDemoRow[]
}
export function tableDemoRows(count = 4): TableDemoRow[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1, name: ['张三', '李四', '王五', '赵六'][index % 4] + (index > 3 ? index + 1 : ''),
    profile: { city: ['杭州', '上海', '北京', '杭州'][index % 4] }, department: index % 2 ? '产品部' : '研发部',
    amount: (index + 1) * 125, enabled: index % 2 === 0, selectable: index !== 1,
  }))
}
