import assert from 'node:assert/strict'
import { cp, mkdir, mkdtemp, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import { packageRoot } from './build-paths'

const compilerVue33 = createRequire(import.meta.url)('@vue/compiler-sfc-compat') as typeof import('@vue/compiler-sfc-compat')
compilerVue33.registerTS(createRequire(import.meta.url)('typescript'))

const root = resolve('.')
const pnpm = process.env.npm_execpath
assert.ok(pnpm, '请通过 pnpm verify:vue33 运行')
await mkdir('.verify', { recursive: true })
const fixture = await mkdtemp(resolve('.verify/vue33-'))
await writeFile(resolve(fixture, 'package.json'), JSON.stringify({
  name: 'dzs-vue33-consumer', private: true, type: 'module',
  dependencies: { vue: '3.3.0', 'element-plus': '2.5.6' },
}))
const nodeCli = /\.[cm]?js$/.test(pnpm)
const installed = spawnSync(nodeCli ? process.execPath : pnpm, nodeCli
  ? [pnpm, 'install', '--ignore-workspace', '--ignore-scripts', '--network-concurrency', '1']
  : ['install', '--ignore-workspace', '--ignore-scripts', '--network-concurrency', '1'], { cwd: fixture, encoding: 'utf8' })
assert.equal(installed.status, 0, installed.stdout + installed.stderr)
await cp(packageRoot, resolve(fixture, 'node_modules/dzs-ui'), { recursive: true })
const require = createRequire(resolve(fixture, 'package.json'))
assert.equal((require('vue') as { version: string }).version, '3.3.0')
await writeFile(resolve(fixture, 'app.vue'), `<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from 'dzs-ui/dzs-button'
const loading = ref(false)
function submit(event: MouseEvent) { loading.value = !loading.value; console.log(event.clientX) }
</script>
<template>
  <dzs-button type="primary" :loading="loading" loading-text="提交中" @click="submit">
    <template #icon-left>＋</template>提交<template #icon-right>→</template>
  </dzs-button>
</template>
`)
await writeFile(resolve(fixture, 'global.vue'), `<template>
  <dzs-button type="primary" size="medium">全局组件</dzs-button>
  <!-- @vue-expect-error -->
  <dzs-button size="invalid">错误尺寸</dzs-button>
</template>
`)
await writeFile(resolve(fixture, 'main.ts'), `import { createApp } from 'vue'
import DzsUI from 'dzs-ui'
import App from './app.vue'
import 'dzs-ui/theme-chalk/dzs-button.css'
createApp(App).use(DzsUI).mount('#app')
`)
await writeFile(resolve(fixture, 'tsconfig.json'), JSON.stringify({
  compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'Bundler', strict: true, skipLibCheck: false, types: [], lib: ['ES2022', 'DOM'], noEmit: true },
  vueCompilerOptions: { target: 3.3, strictTemplates: true }, include: ['*.ts', '*.vue'],
}))
const typecheck = spawnSync(process.execPath, ['--max-old-space-size=512', resolve('node_modules/vue-tsc/bin/vue-tsc.js'), '--noEmit', '-p', resolve(fixture, 'tsconfig.json')], { cwd: fixture, encoding: 'utf8' })
assert.equal(typecheck.status, 0, typecheck.stdout + typecheck.stderr)
console.log('✓ Vue 3.3.0：声明文件严格检查（skipLibCheck=false）、按需组件与全局模板类型')

// 在独立进程中先安装 DOM，再加载消费项目真实使用的 Vue 3.3 运行时。
const runtime = spawnSync(process.execPath, ['--input-type=commonjs', '-e', `
  (async () => {
    const assert = require('node:assert/strict');
    const { createRequire } = require('node:module');
    const localRequire = createRequire(process.cwd() + '/package.json');
    const { Window } = require(${JSON.stringify(resolve(root, 'node_modules/happy-dom'))});
    const window = new Window();
    for (const key of ['window', 'document', 'Node', 'Element', 'HTMLElement', 'SVGElement', 'HTMLButtonElement']) globalThis[key] = key === 'window' ? window : key === 'document' ? window.document : window[key];
    const { createApp, h, ref, nextTick, version } = localRequire('vue');
    assert.equal(version, '3.3.0');
    const DzsUI = localRequire('dzs-ui').default;
    const { DzsButton } = await import('dzs-ui/dzs-button');
    const loading = ref(false);
    const disabled = ref(false);
    let clicks = 0;
    const app = createApp({ render: () => h(DzsButton, { type: 'primary', loading: loading.value, disabled: disabled.value, loadingText: '提交中', onClick: () => clicks++ }, { default: () => '提交', 'icon-left': () => '+', 'icon-right': () => '→' }) });
    app.use(DzsUI);
    assert.equal(app.component('DzsButton').name, 'DzsButton');
    const container = document.createElement('div'); document.body.appendChild(container); app.mount(container);
    const button = container.querySelector('button');
    assert.equal(button.textContent, '+提交→'); button.click(); assert.equal(clicks, 1);
    loading.value = true; await nextTick(); assert.equal(button.disabled, true); assert.equal(button.textContent, '提交中→'); assert.ok(button.querySelector('.dzs-button-spinner')); button.click(); assert.equal(clicks, 1);
    loading.value = false; disabled.value = true; await nextTick(); assert.equal(button.disabled, true); button.click(); assert.equal(clicks, 1);
    disabled.value = false; await nextTick(); button.click(); assert.equal(clicks, 2);
    app.unmount();
  })().catch(error => { console.error(error); process.exitCode = 1; });
`], { cwd: fixture, encoding: 'utf8' })
assert.equal(runtime.status, 0, runtime.stdout + runtime.stderr)
console.log('✓ Vue 3.3.0：CommonJS / ESM、全局安装、左右图标、点击、加载和禁用交互')

await build({
  configFile: false, root: fixture, logLevel: 'silent',
  plugins: [vue({ compiler: compilerVue33 as unknown as NonNullable<Parameters<typeof vue>[0]>['compiler'] })],
  build: { write: false, lib: { entry: resolve(fixture, 'main.ts'), formats: ['es'] } },
})
console.log('✓ Vue 3.3.0：真实消费项目 SFC 编译与 CSS 构建；搭配 Element Plus 2.5.6 安装')
