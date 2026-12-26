import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, relative, resolve } from 'node:path'
import { compileStringAsync } from 'sass'
import { libraryDir, packageRoot } from './build-paths'

const loadPaths = [resolve('node_modules'), resolve('src')]
const entries = [
  [resolve(libraryDir, 'style.css'), '@use "style.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-button.css'), '@use "styles/components/dzs-button.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-markdown.css'), '@use "styles/components/dzs-markdown.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-editor.css'), '@use "styles/components/dzs-editor.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-upload-img.css'), '@use "styles/components/dzs-upload-img.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-upload-file.css'), '@use "styles/components/dzs-upload-file.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-header-button.css'), '@use "styles/components/dzs-header-button.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-dialog.css'), '@use "styles/components/dzs-dialog.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-form.css'), '@use "styles/components/dzs-form.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-table.css'), '@use "styles/components/dzs-table.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-article-item.css'), '@use "styles/components/dzs-article-item.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-backtop.css'), '@use "styles/components/dzs-backtop.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-identifying-code-canvans.css'), '@use "styles/components/dzs-identifying-code-canvans.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-ip-input.css'), '@use "styles/components/dzs-ip-input.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-notice-bar.css'), '@use "styles/components/dzs-notice-bar.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-pull-to-refresh.css'), '@use "styles/components/dzs-pull-to-refresh.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-license-plate-keyboard.css'), '@use "styles/components/dzs-license-plate-keyboard.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-qr-code.css'), '@use "styles/components/dzs-qr-code.scss"; @use "styles/theme.scss";'],
  [resolve(libraryDir, 'theme-chalk/dzs-slide-verification.css'), '@use "styles/components/dzs-slide-verification.scss"; @use "styles/theme.scss";'],
] as const
await mkdir(resolve(libraryDir, 'theme-chalk'), { recursive: true })
for (const [file, source] of entries) {
  const result = await compileStringAsync(source, { loadPaths, style: 'compressed', silenceDeprecations: ['legacy-js-api'] })
  await writeFile(file, result.css)
  console.log(`样式产物：${file} (${Buffer.byteLength(result.css)} bytes)`)
}

// 编辑器类型随包本地化，消费项目无需安装 tinymce 只为解析类型。
const tinyTypes = resolve(libraryDir, 'types/tinymce.d.ts')
await copyFile('node_modules/tinymce/tinymce.d.ts', tinyTypes)
async function localizeTypes(directory: string): Promise<void> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = resolve(directory, entry.name)
    if (entry.isDirectory()) await localizeTypes(file)
    else if (entry.name.endsWith('.d.ts') && file !== tinyTypes) {
      const source = await readFile(file, 'utf8')
      if (!/['"]tinymce['"]/.test(source)) continue
      let target = relative(dirname(file), tinyTypes).replace(/\\/g, '/').replace(/\.d\.ts$/, '')
      if (!target.startsWith('.')) target = './' + target
      await writeFile(file, source.replace(/(['"])tinymce\1/g, (_, quote: string) => quote + target + quote))
    }
  }
}
await localizeTypes(libraryDir)
await mkdir(resolve(libraryDir, 'licenses'), { recursive: true })
for (const vendor of ['tinymce', 'mavon-editor', 'mammoth', 'highlight.js']) {
  for (const name of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'license.md', 'license.txt']) {
    try { await copyFile(resolve('node_modules', vendor, name), resolve(libraryDir, 'licenses', `${vendor}.txt`)); break } catch { /* 此包使用其他许可证文件名时继续查找。 */ }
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
for (const legacyPath of ['dist/dist', 'dist/docs', 'dist/playground', 'dist/package.json', 'dist/README.md']) {
  await rm(resolve(legacyPath), { recursive: true, force: true })
}
