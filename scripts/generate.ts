import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { components } from './components'

const check = process.argv.includes('--check')
const read = (file: string) => readFileSync(file, 'utf8').replaceAll('\r\n', '\n')
function sync(file: string, text: string) {
  if (existsSync(file) && read(file) === text) return
  if (check) throw new Error(`${file} 与组件清单不一致，请运行 pnpm generate`)
  writeFileSync(file, text)
}

const header = '// 由 scripts/generate.ts 生成，请修改 scripts/components.ts。\n'
const slugs = components.map((c) => c.slug)
assert.deepEqual(
  [...slugs].sort(),
  readdirSync('src/components')
    .filter((name) => name.startsWith('dzs-'))
    .sort(),
)
const metadata = JSON.parse(read('package.json'))
for (const key of Object.keys(metadata.exports)) if (key.startsWith('./dzs-')) delete metadata.exports[key]
for (const { slug } of components) {
  for (const file of [
    `src/components/${slug}/index.ts`,
    `src/styles/components/${slug}.scss`,
    `docs/components/${slug}.md`,
  ]) {
    assert.ok(existsSync(file), `缺少组件文件 ${file}`)
  }
  const base = `./dist/dist/components/${slug}/index`
  metadata.exports['./' + slug] = { types: base + '.d.ts', import: base + '.mjs', require: base + '.cjs' }
}
sync('package.json', JSON.stringify(metadata, null, 2) + '\n')
sync('src/components/index.ts', header + slugs.map((slug) => `export * from './${slug}'\n`).join(''))
sync(
  'src/install-components.ts',
  header +
    "import type { App } from 'vue'\n" +
    components.map(({ name, slug }) => `import { ${name} } from './components/${slug}'\n`).join('') +
    '\nexport function installComponents(app: App) {\n' +
    components.map(({ name }) => `  app.use(${name})\n`).join('') +
    '}\n',
)
sync(
  'src/types/global.ts',
  header +
    "declare module 'vue' {\n  export interface GlobalComponents {\n" +
    components
      .map(({ name, slug }) => {
        const type = `typeof import('../components/${slug}')['${name}']`
        return `    ${name}: ${type}\n    '${slug}': ${type}\n`
      })
      .join('') +
    '  }\n}\nexport {}\n',
)
sync('src/styles/components.scss', header + slugs.map((slug) => `@use './components/${slug}.scss';\n`).join(''))
console.log(`${components.length} 个组件的入口、类型、样式和文档已${check ? '校验' : '同步'}`)
