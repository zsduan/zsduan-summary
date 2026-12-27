import { copyFile, cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, relative, resolve } from 'node:path'
import { compileStringAsync } from 'sass'
import { components } from './components'
import { libraryDir, packageRoot } from './build-paths'

const loadPaths = [resolve('node_modules'), resolve('src')]
const entries = [
  [resolve(libraryDir, 'style.css'), '@use "style.scss";'],
  ...components.map(({ slug }) => [
    resolve(libraryDir, `theme-chalk/${slug}.css`),
    `@use "styles/components/${slug}.scss"; @use "styles/theme.scss";`,
  ]),
] as const
await mkdir(resolve(libraryDir, 'theme-chalk'), { recursive: true })
for (const [file, source] of entries) {
  const result = await compileStringAsync(source, { loadPaths, style: 'compressed', silenceDeprecations: ['legacy-js-api'] })
  await writeFile(file, result.css)
  console.log(`样式产物：${file} (${Buffer.byteLength(result.css)} bytes)`)
}

// 两个浏览器运行时都已打入包内，声明也必须能在只装了对等依赖的项目中解析。
const tinyTypes = resolve(libraryDir, 'types/tinymce.d.ts')
await copyFile('node_modules/tinymce/tinymce.d.ts', tinyTypes)
const signalTypes = resolve(libraryDir, 'types/signalr')
const signalPackage = resolve('node_modules/@microsoft/signalr')
const { name, version, typings } = JSON.parse(await readFile(resolve(signalPackage, 'package.json'), 'utf8'))
// 保留原包名、版本及声明相对路径，让 TS 识别业务项目已安装的同版本 HubConnection。
await mkdir(signalTypes, { recursive: true })
await writeFile(resolve(signalTypes, 'package.json'), JSON.stringify({ name, version, typings }) + '\n')
await cp(resolve(signalPackage, 'dist/esm'), resolve(signalTypes, 'dist/esm'), {
  recursive: true,
  filter: file => file.endsWith('.d.ts') || file === resolve(signalPackage, 'dist/esm'),
})
const localTypes = new Map([['tinymce', tinyTypes], ['@microsoft/signalr', signalTypes]])
async function localizeTypes(directory: string): Promise<void> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = resolve(directory, entry.name)
    if (file === tinyTypes || file === signalTypes) continue
    if (entry.isDirectory()) await localizeTypes(file)
    else if (entry.name.endsWith('.d.ts')) {
      const source = await readFile(file, 'utf8')
      const updated = source.replace(/(['"])(tinymce|@microsoft\/signalr)\1/g, (_, quote, id) => {
        const target = relative(dirname(file), localTypes.get(id)!).replaceAll('\\', '/').replace(/\.d\.ts$/, '')
        return quote + (target.startsWith('.') ? target : './' + target) + quote
      })
      if (updated !== source) await writeFile(file, updated)
    }
  }
}
await localizeTypes(libraryDir)
await mkdir(resolve(libraryDir, 'licenses'), { recursive: true })
for (const vendor of ['tinymce', 'mavon-editor', 'mammoth', 'highlight.js', 'crypto-js', 'qrcode', 'spark-md5', 'xlsx', '@microsoft/signalr']) {
  for (const name of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'license.md', 'license.txt']) {
    try { await copyFile(resolve('node_modules', vendor, name), resolve(libraryDir, 'licenses', `${vendor.replace('/', '-')}.txt`)); break } catch { /* 此包使用其他许可证文件名时继续查找。 */ }
  }
}

// 外层 dist 是独立包根目录，整体复制为 node_modules/dzs-ui 即可使用。
const metadata = JSON.parse(await readFile('package.json', 'utf8')) as Record<string, unknown>
function packageTargets(value: unknown): unknown {
  if (typeof value === 'string') return value.replace(/^\.\/dist\/dist\//, './dist/')
  if (Array.isArray(value)) return value.map(packageTargets)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, packageTargets(entry)]))
  }
  return value
}
const fields = [
  'name', 'version', 'description', 'type', 'license', 'main', 'module', 'types',
  'exports', 'files', 'sideEffects', 'peerDependencies', 'peerDependenciesMeta',
  'dependencies', 'optionalDependencies', 'publishConfig', 'repository', 'homepage',
  'bugs', 'author', 'contributors', 'keywords', 'funding',
]
const manifest = Object.fromEntries(fields.filter(key => metadata[key] !== undefined).map(key => [key, packageTargets(metadata[key])]))
await mkdir(packageRoot, { recursive: true })
await writeFile(resolve(packageRoot, 'package.json'), JSON.stringify(manifest, null, 2) + '\n')
await copyFile('README.md', resolve(packageRoot, 'README.md'))
await copyFile('README_ZH.md', resolve(packageRoot, 'README_ZH.md'))
await copyFile('LICENSE', resolve(packageRoot, 'LICENSE'))
console.log(`完整包目录：${packageRoot}（package.json + README.md + README_ZH.md + LICENSE + dist/）`)

// 清理迁移前的平铺产物；按日期存放的新构建不会覆盖其他日期的归档。
for (const legacyPath of ['dist/dist', 'dist/docs', 'dist/package.json', 'dist/README.md']) {
  await rm(resolve(legacyPath), { recursive: true, force: true })
}
