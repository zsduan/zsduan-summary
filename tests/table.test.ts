import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { ElPagination } from 'element-plus'
import { DzsTable } from '../src/components/dzs-table'
import type { DzsTableProps, DzsTableRow, TableHeader } from '../src/components/dzs-table'
import { filterRows } from '../src/components/dzs-table/helpers'
import TableDemo from '../docs/demos/table-demo.vue'
import TableJsxDemo from '../docs/demos/table-jsx-demo.vue'

const wrappers: Array<{ unmount(): void }> = []
afterEach(() => { wrappers.splice(0).forEach(wrapper => wrapper.unmount()); document.body.innerHTML = ''; localStorage.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals() })
function table(props: DzsTableProps = {}, slots: Record<string, (scope: { row: DzsTableRow; value: unknown }) => ReturnType<typeof h>> = {}) {
  const wrapper = mount(DzsTable, { props: { tableHeader: [{ key: 'name', label: '姓名' }], list: [{ id: 1, name: '张三' }, { id: 2, name: '李四' }], showSider: false, ...props }, slots, attachTo: document.body })
  wrappers.push(wrapper)
  return wrapper
}
describe('迁移表格', () => {
  it('隐藏最后一列时同步清空父级选中记录，恢复后选择仍为空', async () => {
    const list = [{ id: 1, name: 'Alice' }]
    const wrapper = table({ list, showCheckbox: true, tableOptions: { rowKey: 'id' } })
    await wrapper.vm.setSelection(list)
    expect(wrapper.vm.getSelectionRows()).toEqual(list)
    wrapper.vm.setVisibleColumns([])
    await nextTick()
    expect(wrapper.vm.getSelectionRows()).toEqual([])
    wrapper.vm.setVisibleColumns(['name'])
    await flushPromises()
    expect(wrapper.vm.getSelectionRows()).toEqual([])
    expect(wrapper.emitted('selectionChange')).toEqual([[list], [[]]])
  })
  it('配置、嵌套字段、formatter、操作顺序与原生实例访问', async () => {
    const formatter = vi.fn((row: DzsTableRow) => '¥' + row.amount)
    const wrapper = table({ tableHeader: [{ key: 'profile.city', label: '城市' }, { key: 'amount', label: '金额', props: { formatter } }], list: [{ id: 1, profile: { city: '杭州' }, amount: 0 }], operation: ['detail', 'edit', 'delete'], operationOption: { width: 200 }, tableOptions: { rowKey: 'id' } })
    await flushPromises()
    expect(wrapper.find('tbody').text()).toContain('杭州')
    expect(wrapper.find('tbody').text()).toContain('¥0')
    const actions = wrapper.findAll('.dzs-table__actions button')
    expect(actions.map(action => action.text())).toEqual(['详情', '编辑', '删除'])
    await actions[0].trigger('click')
    expect(wrapper.emitted('onDetails')?.[0][0]).toMatchObject({ id: 1 })
    expect(wrapper.emitted('change')?.[0][0]).toMatchObject({ status: 'details', data: { id: 1 } })
    expect(wrapper.emitted('change')).toHaveLength(1)
    expect(typeof wrapper.vm.getTableMethods()?.doLayout).toBe('function')
  })
  it('render 保留闭包并响应列表更新；支持插槽和自定义表头', async () => {
    const clicked = vi.fn()
    const columns: TableHeader[] = [{ key: 'name', label: '姓名', renderHeader: () => h('strong', '函数表头'), render: (row, { $index }) => h('button', { class: 'render-test', onClick: () => clicked(row.id, $index) }, String(row.name)) }, { key: 'profile.city', label: '城市', isSlot: true }]
    const wrapper = table({ tableHeader: columns, list: [{ id: 1, name: '张三', profile: { city: '杭州' } }] }, { 'profile.city': ({ value }) => h('em', '城市：' + value) })
    await flushPromises()
    expect(wrapper.find('thead').text()).toContain('函数表头')
    expect(wrapper.find('tbody em').text()).toBe('城市：杭州')
    await wrapper.find('.render-test').trigger('click')
    expect(clicked).toHaveBeenCalledWith(1, 0)
    await wrapper.setProps({ list: [{ id: 1, name: '新姓名', profile: { city: '上海' } }] })
    expect(wrapper.find('.render-test').text()).toBe('新姓名')
    expect(columns[0].render).toBeTypeOf('function')
  })
  it('选择回显按 row-key 映射副本，重复选择不反选，禁选行生效', async () => {
    const rows = [{ id: 1, name: '张三' }, { id: 2, name: '李四', selectable: false }]
    const nativeSelection = vi.fn()
    const wrapper = table({ list: rows, showCheckbox: true, tableOptions: { rowKey: 'id', onSelectionChange: nativeSelection } })
    await flushPromises()
    await wrapper.vm.setSelection(rows)
    await flushPromises()
    expect(wrapper.vm.getSelectionRows().map(row => row.id)).toEqual([1])
    await wrapper.vm.setSelection([rows[0]])
    expect(wrapper.vm.getSelectionRows()).toHaveLength(1)
    expect(nativeSelection).toHaveBeenCalledTimes(1)
    expect(wrapper.emitted('selectionChange')).toHaveLength(1)
    await wrapper.vm.setSelection()
    expect(wrapper.vm.getSelectionRows()).toHaveLength(0)
  })
  it('批量选择使用复选列的 selectable 和当前行索引，允许取消禁选行', async () => {
    const rows = [{ id: 1, name: 'a' }, { id: 2, name: 'b' }]
    const wrapper = table({
      list: rows, showCheckbox: true, tableOptions: { rowKey: 'id' },
      selectionOption: { selectable: (_row: DzsTableRow, index: number) => index === 1 },
    })
    await flushPromises()
    await wrapper.vm.setSelection([rows[1], rows[0], rows[1]])
    expect(wrapper.vm.getSelectionRows()).toEqual([rows[1]])
    await wrapper.setProps({ selectionOption: { selectable: () => false } })
    await wrapper.vm.setSelection(rows, false)
    expect(wrapper.vm.getSelectionRows()).toEqual([])
  })
  it.each([0, 1])('筛选后批量选择和界面都按当前下标 %i 判断，忽略已过滤的行', async allowed => {
    const list = [{ id: 1, name: 'Alpha' }, { id: 2, name: 'Beta' }]
    const wrapper = table({
      list, showCheckbox: true, tableOptions: { rowKey: 'id' },
      selectionOption: { selectable: (_row: DzsTableRow, index: number) => index === allowed },
    })
    wrapper.vm.search('Beta', 'name')
    await flushPromises()
    const checkbox = wrapper.get<HTMLInputElement>('tbody .el-checkbox input')
    expect(checkbox.element.disabled).toBe(allowed !== 0)
    await wrapper.vm.setSelection([{ id: 2 }, { id: 1 }])
    await flushPromises()
    expect(checkbox.element.checked).toBe(!checkbox.element.disabled)
    expect(wrapper.vm.getSelectionRows()).toEqual(allowed === 0 ? [list[1]] : [])
    expect(wrapper.emitted('selectionChange')).toEqual(allowed === 0 ? [[[list[1]]]] : undefined)
  })
  it('无 row-key 时按原行引用匹配筛选后的副本，避免按原下标选错行', async () => {
    const list = [{ name: 'Alpha' }, { name: 'Beta' }]
    const wrapper = table({ list, showCheckbox: true })
    wrapper.vm.search('Beta', 'name')
    await wrapper.vm.setSelection([list[0]])
    expect(wrapper.vm.getSelectionRows()).toEqual([])
    await wrapper.vm.setSelection([list[1]])
    expect(wrapper.vm.getSelectionRows()).toEqual([list[1]])
  })
  it('搜索使用最新数据、字面匹配且不改变原列表；清空始终恢复全部数据', async () => {
    const rows = [{ id: 1, profile: { city: 'Hangzhou [A]' }, amount: 0 }, { id: 2, profile: { city: '上海' }, amount: 2 }]
    const wrapper = table({ tableHeader: [{ key: 'profile.city', label: '城市' }], list: rows })
    expect(wrapper.vm.search('[a]', 'profile.city').map(row => row.id)).toEqual([1])
    expect(rows[0].amount).toBe(0)
    await wrapper.setProps({ list: [{ id: 3, profile: { city: '[A] 新数据' } }] })
    expect(wrapper.vm.getTableData().map(row => row.id)).toEqual([3])
    expect(wrapper.vm.search('', 'profile.city')).toHaveLength(1)
    await wrapper.setProps({ list: Array.from({ length: 201 }, (_, id) => ({ id, profile: { city: '杭州' } })) })
    expect(wrapper.vm.search('杭州', 'profile.city')).toHaveLength(201)
    await wrapper.setProps({ forceSearch: true })
    expect(wrapper.vm.search('不存在', 'profile.city')).toHaveLength(0)
    expect(wrapper.vm.search('')).toHaveLength(201)
  })
  it('树搜索保留祖先和子树，不删除原 children，支持多级表头', async () => {
    const rows = [{ id: 1, name: '团队', nodes: [{ id: 2, name: '张三' }, { id: 3, name: '李四' }] }]
    expect(filterRows(rows, 'name', '张', 'nodes')).toEqual([{ ...rows[0], nodes: [rows[0].nodes[0]] }])
    expect(filterRows(rows, 'name', '团队', 'nodes')[0].nodes).toHaveLength(2)
    expect(rows[0].nodes).toHaveLength(2)
    const wrapper = table({ list: rows, tableHeader: [{ key: 'group', label: '用户信息', children: [{ key: 'name', label: '姓名' }, { key: 'id', label: 'ID' }] }], tableOptions: { rowKey: 'id', treeProps: { children: 'nodes' }, defaultExpandAll: true } })
    await flushPromises()
    expect(wrapper.find('thead').text()).toContain('用户信息')
    expect(wrapper.find('tbody').text()).toContain('张三')
  })
  it('选择单个子列保留祖先，选择父列恢复整组', async () => {
    const wrapper = table({ tableHeader: [{ key: 'group', label: '组', children: [
      { label: '子组', children: [{ key: 'name', label: '姓名' }, { key: 'id', label: '编号' }] },
    ] }] })
    wrapper.vm.setVisibleColumns(['name'])
    await flushPromises()
    expect(wrapper.get('thead').text()).toContain('子组')
    expect(wrapper.get('thead').text()).toContain('姓名')
    expect(wrapper.get('thead').text()).not.toContain('编号')
    wrapper.vm.setVisibleColumns(['group'])
    await flushPromises()
    expect(wrapper.get('thead').text()).toContain('编号')
  })
  it('实际每页五条时八条记录也可分页，支持动态配置', async () => {
    const wrapper = table({ total: 8, pageSize: 5 })
    expect(wrapper.getComponent(ElPagination).props('pageSize')).toBe(5)
    await wrapper.setProps({ pageSize: undefined, paginationOptions: { pageSize: 4 } })
    expect(wrapper.getComponent(ElPagination).props('pageSize')).toBe(4)
    await wrapper.setProps({ total: 4 })
    expect(wrapper.findComponent(ElPagination).exists()).toBe(false)
  })
  it('轻量模式复用行，可切回默认副本模式和按原行选择', async () => {
    const rows = [{ name: 'a' }, { name: 'b' }]
    const wrapper = table({ lightweight: true, list: rows, showCheckbox: true })
    expect(wrapper.vm.search('')[0]).toBe(rows[0])
    await wrapper.setProps({ lightweight: false })
    expect(wrapper.vm.search('')[0]).not.toBe(rows[0])
    await wrapper.vm.setSelection([rows[1], rows[1]])
    expect(wrapper.vm.getSelectionRows()).toEqual([rows[1]])
  })
  it('分页仅发出一次回调，保留 admin 与旧版事件，不自动截取数据', async () => {
    const wrapper = table({ total: 99 })
    const pagination = wrapper.findComponent(ElPagination)
    pagination.vm.$emit('update:current-page', 2)
    await nextTick()
    expect(wrapper.emitted('onPageChange')).toEqual([[{ status: 'page', title: '页码改变', data: 2 }]])
    expect(wrapper.emitted('currentChange')).toEqual([[2]])
    expect(wrapper.emitted('update:currentPage')).toEqual([[2]])
    pagination.vm.$emit('update:page-size', 20)
    await nextTick()
    expect(wrapper.emitted('sizeChange')).toEqual([[20]])
    expect(wrapper.emitted('onPageChange')).toHaveLength(2)
    expect(wrapper.findComponent({ name: 'ElTable' }).props('data')).toHaveLength(2)
  })
  it('隐藏所有列后可恢复工具；行高存储与宽度观察器正确清理', async () => {
    const disconnect = vi.fn()
    vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect = disconnect })
    localStorage.setItem('dzs-table-height', 'middle')
    const wrapper = table({ showSider: true })
    await flushPromises()
    expect(wrapper.classes()).toContain('dzs-table--middle')
    wrapper.vm.setVisibleColumns([])
    await nextTick()
    expect(wrapper.find('.dzs-table__empty').exists()).toBe(true)
    expect(wrapper.find('[aria-label="列设置"]').exists()).toBe(true)
    wrapper.vm.setVisibleColumns(['name'])
    await flushPromises()
    expect(wrapper.find('tbody').text()).toContain('张三')
    wrapper.vm.setDensity('mini')
    expect(localStorage.getItem('dzs-table-height')).toBe('mini')
    wrapper.unmount(); wrappers.pop()
    expect(disconnect).toHaveBeenCalled()
  })
  it('真实 .vue TSX 示例可点击，全部文档示例可挂载', async () => {
    const jsx = mount(TableJsxDemo)
    wrappers.push(jsx)
    await flushPromises()
    expect(jsx.find('tbody').text()).toContain('当前计数：0')
    await jsx.find('tbody .dzs-button').trigger('click')
    expect(jsx.find('tbody').text()).toContain('当前计数：1')
    for (const variant of ['basic', 'slots', 'render', 'selection', 'pagination', 'tools', 'tree', 'grouped', 'native', 'states'] as const) {
      const demo = mount(TableDemo, { props: { variant } })
      try { await flushPromises(); expect(demo.find('tbody').text(), variant).toContain(variant === 'tree' ? '研发团队' : '张三') } finally { demo.unmount() }
    }
  })
})
