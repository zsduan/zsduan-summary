import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { realpath, rm } from 'node:fs/promises'
import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { libraryDir, packageRoot } from './build-paths'

const projectRoot = await realpath(fileURLToPath(new URL('../', import.meta.url)))
const outputDir = libraryDir
// 只清理日期目录里的内层库产物，保留该目录中的 README 和 package.json。
assert.equal(dirname(outputDir), packageRoot)
assert.equal(dirname(dirname(packageRoot)), resolve(projectRoot, 'dist'))
assert.equal(basename(packageRoot), 'dzs-ui')
assert.equal(basename(outputDir), 'dist')
await rm(outputDir, { recursive: true, force: true })

execFileSync(
  process.execPath,
  [
    resolve('node_modules/vue-tsc/bin/vue-tsc.js'),
    '-p',
    'tsconfig.lib.json',
    '--declaration',
    '--emitDeclarationOnly',
    '--rootDir',
    'src',
    '--outDir',
    outputDir,
  ],
  { stdio: 'inherit' },
)
