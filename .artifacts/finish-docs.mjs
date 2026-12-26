import fs from 'node:fs'
for (const name of fs.readdirSync('docs/components')) {
 const file = 'docs/components/' + name
 let text = fs.readFileSync(file, 'utf8').replaceAll('\\\\|', '\\|')
 text = text.replaceAll('默认 v-model；优先于 value 或 is-show', '默认 v-model；与旧版模型同时传入时优先')
 text = text.replaceAll('`无`', '无')
 text = text.replace('refreshing: boolean, height: number, finish:', 'text: string, refreshing: boolean, refresh: () => boolean, finish:')
 text = text.replaceAll('每页条数 / 页码 | `value: number`', (name.includes('table') ? '分页变化' : '每页条数 / 页码') + ' | `value: number`')
 if (name === 'dzs-table.md') text = text.replace('| sizeChange | 分页变化', '| sizeChange | 每页条数变化').replace('| currentChange | 分页变化', '| currentChange | 页码变化')
 if (name === 'dzs-header-button.md') text = text.replace('| batch-delete |', ['add','export','exportAll','exportCurrent','exportSelect','batchDelete'].map(action => `| ${action} | 对应操作触发；batchDelete 在确认后触发 | 无 | \`void\` |`).join('\n') + '\n| batch-delete |')
 if (name === 'dzs-form.md') text = text.replaceAll('`model: model; set-value: setFieldValue`', '`{ model: DzsFormData, setValue: (path: string, value: unknown) => void }`').replaceAll('`model: model; submit: onSubmit; reset: onReset`', '`{ model: DzsFormData, submit: DzsFormExpose["onSubmit"], reset: DzsFormExpose["onReset"] }`').replaceAll('`model: model; submit: onSubmit; cancel: onCancel`', '`{ model: DzsFormData, submit: DzsFormExpose["onSubmit"], cancel: DzsFormExpose["onCancel"] }`')
 fs.writeFileSync(file, text)
}
for (const name of ['excel','copy','format-html-images']) {
 const file = `docs/tools/${name}.md`
 let text = fs.readFileSync(file, 'utf8')
 if (!text.includes("import { withBase } from 'vitepress'")) text = text.replace(/```ts\r?\n/, "```ts\nimport { withBase } from 'vitepress'\n")
 fs.writeFileSync(file,text)
}
// Demo modules import their actual components, without traversing the library plugin.
for (const name of fs.readdirSync('docs/demos').filter(name => name.endsWith('.vue'))) {
 const file = 'docs/demos/' + name
 let text = fs.readFileSync(file, 'utf8').replace(/^import \{ ([^}]+) \} from ['"]\.\.\/\.\.\/src['"]\r?$/gm, (_, names) => names.split(',').map(name => name.trim()).map(name => {
  const dir = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
  if (!fs.existsSync(`src/components/${dir}/index.ts`)) throw new Error('Unknown export: '+name)
  return `import { ${name} } from '../../src/components/${dir}'`
 }).join('\n'))
 fs.writeFileSync(file, text)
}
console.log('表格转义、事件细项、示例资源代码与组件依赖已修正')
