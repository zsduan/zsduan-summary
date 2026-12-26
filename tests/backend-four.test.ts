import { afterEach, describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { ElDropdown } from 'element-plus'
import BackendFourDemo from '../docs/demos/backend-four-demo.vue'
import { DzsForm } from '../src/components/dzs-form'

const wrappers: Array<{ unmount(): void }> = []
afterEach(() => { wrappers.splice(0).forEach(wrapper => wrapper.unmount()); document.body.innerHTML = '' })
function setup() {
  const wrapper = mount(BackendFourDemo, { attachTo: document.body })
  wrappers.push(wrapper)
  return wrapper
}
async function click(wrapper: ReturnType<typeof setup>, label: string) {
  const button = Array.from(document.querySelectorAll('button')).find(item => item.textContent?.replace(/^[＋↑×]\s*/, '').trim() === label)
  expect(button, label).toBeDefined()
  expect(wrapper.exists()).toBe(true)
  button!.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  await flushPromises()
}

describe('后台四件套组合展示', () => {
  it('搜索提交后筛选，重置恢复全部数据', async () => {
    const wrapper = setup()
    await flushPromises()
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    await wrapper.find('input[placeholder="请输入姓名"]').setValue('王小妞')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    await click(wrapper, '搜索')
    expect(wrapper.findAll('tbody tr')).toHaveLength(1)
    expect(wrapper.find('tbody').text()).toContain('王小妞')
    await click(wrapper, '重置')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect((wrapper.find('input[placeholder="请输入姓名"]').element as HTMLInputElement).value).toBe('')
  })
  it('新增校验和保存、编辑取消与保存、详情只读完整联动', async () => {
    const wrapper = setup()
    await click(wrapper, '新增')
    await click(wrapper, '保存')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    const editor = () => wrapper.findAllComponents(DzsForm).find(form => !form.props('inline'))!
    editor().vm.setFieldValue('name', '新增用户测试')
    editor().vm.setFieldValue('gender', '女')
    editor().vm.setFieldValue('address', '杭州测试地址')
    await click(wrapper, '保存')
    expect(wrapper.findAll('tbody tr')).toHaveLength(3)
    expect(wrapper.find('tbody').text()).toContain('新增用户测试')
    await click(wrapper, '编辑')
    editor().vm.setFieldValue('name', '取消修改')
    await click(wrapper, '取消')
    expect(wrapper.find('tbody').text()).toContain('王小虎')
    expect(wrapper.find('tbody').text()).not.toContain('取消修改')
    await click(wrapper, '编辑')
    editor().vm.setFieldValue('name', '已修改姓名')
    await click(wrapper, '保存')
    expect(wrapper.find('tbody').text()).toContain('已修改姓名')
    await click(wrapper, '详情')
    expect(editor().props('status')).toBe('details')
    expect(editor().text()).toContain('已修改姓名')
    expect(editor().find('input').exists()).toBe(false)
    expect(document.querySelector('.backend-four__dialog-footer')?.textContent?.trim()).toBe('关闭')
  })
  it('导入、导出和删除显示点击提示，保留示例数据', async () => {
    const wrapper = setup()
    await click(wrapper, '导入')
    expect(wrapper.find('[role="status"]').text()).toContain('点击了导入')
    await click(wrapper, '删除全部')
    expect(wrapper.find('[role="status"]').text()).toContain('点击了删除全部')
    await click(wrapper, '删除')
    expect(wrapper.find('[role="status"]').text()).toContain('点击了删除：王小虎')
    wrapper.findComponent(ElDropdown).vm.$emit('command', 'exportAll')
    await flushPromises()
    expect(wrapper.find('[role="status"]').text()).toContain('点击了导出全部（2 条）')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
  })
})
