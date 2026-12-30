import { readdirSync } from 'node:fs'
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import ComponentOverview from '../docs/.vitepress/theme/component-overview.vue'
import { groups } from '../docs/.vitepress/catalog'

vi.mock('vitepress', () => ({ withBase: (path: string) => '/docs' + path }))

describe('功能总览', () => {
  it('覆盖组件、工具类和指令的全部文档，链接和预览资源使用文档部署目录', () => {
    const wrapper = mount(ComponentOverview)
    const entries = groups.flatMap((group) => group.entries)
    const pages = ['components', 'tools', 'directives'].flatMap((dir) =>
      readdirSync('docs/' + dir)
        .filter((file) => file.endsWith('.md') && !['index.md', 'overview.md'].includes(file))
        .map((file) => '/docs/' + dir + '/' + file.replace(/\.md$/, '.html')),
    )
    const links = wrapper.findAll('a')
    expect(new Set(links.map((link) => link.attributes('href')))).toEqual(new Set(pages))
    expect(links).toHaveLength(entries.length)
    for (const [index, card] of links.entries()) {
      expect(card.text()).toContain(entries[index].title)
      expect(card.text()).toContain(entries[index].api)
      expect(card.get('svg').attributes('aria-hidden')).toBe('true')
    }
    for (const image of wrapper.findAll('image')) {
      expect(image.attributes('href')).toMatch(/^\/docs\/demo\//)
    }
  })

  it('支持中英文和组件标签搜索，可叠加分类筛选并恢复全部结果', async () => {
    const wrapper = mount(ComponentOverview)
    const input = wrapper.get('input')
    await input.setValue('上传')
    expect(wrapper.findAll('a')).toHaveLength(2)
    await wrapper
      .findAll('button')
      .find((button) => button.text().startsWith('组件'))!
      .trigger('click')
    await wrapper
      .findAll('button')
      .find((button) => button.text() === '表单')!
      .trigger('click')
    await input.setValue('UPLOADimg')
    expect(wrapper.get('a').text()).toContain('图片上传')
    await input.setValue('dzs-ip-input')
    expect(wrapper.get('a').text()).toContain('IP 地址输入')
    await input.setValue('按钮')
    expect(wrapper.findAll('a')).toHaveLength(0)
    await wrapper.get('[role="status"] button').trigger('click')
    expect(input.element.value).toBe('')
    expect(wrapper.findAll('section')).toHaveLength(3)
  })

  it('区分同名的工具与指令，按工具方法名搜索可定位到对应文档', async () => {
    const wrapper = mount(ComponentOverview)
    const input = wrapper.get('input')
    await input.setValue('防抖')
    expect(wrapper.findAll('a').map((link) => link.attributes('href'))).toEqual([
      '/docs/tools/debounce.html',
      '/docs/directives/debounce-throttle.html',
    ])
    await wrapper
      .findAll('button')
      .find((button) => button.text().startsWith('工具类'))!
      .trigger('click')
    await input.setValue('createSocket()')
    expect(wrapper.get('a').attributes('href')).toBe('/docs/tools/request.html')
    await input.setValue('')
    await wrapper
      .findAll('button')
      .find((button) => button.text() === '网络')!
      .trigger('click')
    expect(wrapper.findAll('a')).toHaveLength(2)
    await wrapper
      .findAll('button')
      .find((button) => button.text().startsWith('指令'))!
      .trigger('click')
    expect(wrapper.findAll('a')).toHaveLength(12)
    await input.setValue('v-dzs-throttle')
    expect(wrapper.get('a').text()).toContain('点击节流')
    await input.setValue('')
    await wrapper
      .get('[aria-label="指令分类"]')
      .findAll('button')
      .find((button) => button.text() === '内容展示')!
      .trigger('click')
    expect(wrapper.findAll('a')).toHaveLength(3)
    await input.setValue('水印')
    expect(wrapper.get('a').attributes('href')).toBe('/docs/directives/watermark.html')
  })
})
