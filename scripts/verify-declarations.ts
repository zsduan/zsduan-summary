import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import ts from 'typescript'

const fixture = process.argv[2]
assert.ok(fixture)
const root = resolve(fixture, 'node_modules/dzs-ui/dist')
const files = ts.sys.readDirectory(root, ['.d.ts'])
assert.ok(files.length > 0)
const program = ts.createProgram(files, {
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022,
  lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
  strict: true,
  noEmit: true,
  skipLibCheck: false,
  types: [],
})
// 依赖依然参与类型解析，逐个检查 dzs-ui 发布的所有声明，包括按需入口。
const diagnostics = [...program.getOptionsDiagnostics(), ...program.getGlobalDiagnostics()]
for (const file of files) {
  const source = program.getSourceFile(file)
  assert.ok(source, file)
  diagnostics.push(...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source))
}
if (diagnostics.length)
  throw new Error(
    ts.formatDiagnostics(diagnostics, {
      getCurrentDirectory: () => fixture,
      getCanonicalFileName: (name) => name,
      getNewLine: () => '\n',
    }),
  )
console.log(`✓ Vue 3.3.0 下严格检查了 dzs-ui 的 ${files.length} 个声明文件（skipLibCheck=false）`)
