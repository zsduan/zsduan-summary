import { readFileSync } from 'node:fs'
import { createApp } from 'vue'
import { expect, it } from 'vitest'
import { components } from '../scripts/components'
import DzsUI, * as library from '../src'

it('清单内的组件全部可以全局注册，入口与文档一一对应', () => {
  const app = createApp({})
  app.use(DzsUI)
  for (const { name, slug, link } of components) {
    const component = app.component(name)
    expect(component, slug).toBeDefined()
    expect(component).toBe(library[name as keyof typeof library])
    const md = readFileSync('docs' + link + '.md', 'utf8')
    const keys = new Set<string>()
    for (const row of md.split(/\r?\n/)) {
      if (!row.startsWith('|')) {
        keys.clear()
        continue
      }
      const key = row.split('|')[1].trim()
      expect(keys.has(key), slug + ' 存在重复文档项 ' + key).toBe(false)
      keys.add(key)
    }
  }
})
