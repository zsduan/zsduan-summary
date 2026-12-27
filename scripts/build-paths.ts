import { resolve } from 'node:path'

const now = new Date()
const pad = (value: number) => String(value).padStart(2, '0')

/** All generated artifacts for one run share the local build date directory. */
export const buildDate = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
export const buildRoot = resolve('dist', buildDate)
export const packageRoot = resolve(buildRoot, 'dzs-ui')
export const libraryDir = resolve(packageRoot, 'dist')
export const docsDir = resolve(buildRoot, 'docs')
export const githubDocsDir = resolve(buildRoot, 'docs-github')
