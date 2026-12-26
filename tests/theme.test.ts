import { afterEach, describe, expect, it } from 'vitest'
import { compileStringAsync } from 'sass'
import { resolve } from 'node:path'
import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { ElButton } from 'element-plus'
import { DzsButton } from '../src'
import { setTheme } from '../src/tools/color'

const root = defineComponent({ render: () => h('div', [h(DzsButton, { type: 'primary' }, () => '封装'), h(ElButton, { type: 'primary' }, () => '原生')]) })
afterEach(() => { document.head.querySelectorAll('style[data-theme-test]').forEach(node => node.remove()); document.body.innerHTML = ''; document.documentElement.removeAttribute('style') })
async function installStyle(source: string) {
  const compiled = await compileStringAsync('@use "element-plus/theme-chalk/src/button.scss"; ' + source, { loadPaths: [resolve('src'), resolve('node_modules')] })
  const style = document.createElement('style')
  style.dataset.themeTest = 'true'
  style.textContent = compiled.css
  document.head.append(style)
}

describe('实际样式的主题继承', () => {
  it('SCSS with 覆盖后，封装与原生按钮背景一致', async () => {
    await installStyle('@forward "style.scss" with ($dzs-color-primary: #ff6b6b);')
    const wrapper = mount(root, { attachTo: document.body })
    const backgrounds = wrapper.findAll('button').map(button => getComputedStyle(button.element).backgroundColor)
    expect(backgrounds).toEqual(['#ff6b6b', '#ff6b6b'])
    wrapper.unmount()
  })
  it('CSS 后置覆盖和运行时主题都能同步两组按钮', async () => {
    await installStyle('@use "style.scss"; :root { --el-color-primary: #ff6b6b; }')
    const wrapper = mount(root, { attachTo: document.body })
    expect(wrapper.findAll('button').map(button => getComputedStyle(button.element).backgroundColor)).toEqual(['#ff6b6b', '#ff6b6b'])
    setTheme('#16a085')
    expect(wrapper.findAll('button').map(button => getComputedStyle(button.element).backgroundColor)).toEqual(['#16a085', '#16a085'])
    wrapper.unmount()
  })
})
