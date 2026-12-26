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
  it('保留原配置、嵌套字段、formatter、操作顺序与两种原生 ref 访问', async () => {
    const formatter = vi.fn((row: DzsTableRow) => '¥' + row.amount)
    const wrapper = table({ tableHeader: [{ key: 'profile.city', label: '城市' }, { key: 'amount', label: '金额', props: { formatter } }], list: [{ id: 1, profile: { city: '杭州' }, amount: 0 }], operation: ['detail', 'edit', 'delete'], operationWidth: 200, tableOptions: { rowKey: 'id' } })
    await flushPromises()
    expect(wrapper.find('tbody').text()).toContain('杭州')
    expect(wrapper.find('tbody').text()).toContain('¥0')
    const actions = wrapper.findAll('.dzs-table__actions button')
    expect(actions.map(action => action.text())).toEqual(['详情', '编辑', '删除'])
    await actions[0].trigger('click')
    expect(wrapper.emitted('onDetails')?.[0][0]).toMatchObject({ id: 1 })
    expect(wrapper.emitted('change')?.[0][0]).toMatchObject({ status: 'details', data: { id: 1 } })
    expect(wrapper.emitted('onChange')).toHaveLength(1)
    expect(typeof wrapper.vm.getTableMethods().doLayout).toBe('function')
    expect(typeof wrapper.vm.getTableMethods().value?.doLayout).toBe('function')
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
