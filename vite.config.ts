import { defineConfig } from 'vite'
import { readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import Components from 'unplugin-vue-components/vite'
import { libraryDir } from './scripts/build-paths'
import { components } from './scripts/components'

const compilerVue33 = createRequire(import.meta.url)('@vue/compiler-sfc-compat') as typeof import('@vue/compiler-sfc-compat')
compilerVue33.registerTS(createRequire(import.meta.url)('typescript'))

export default defineConfig({
  plugins: [
    vueJsx(),
    // 库产物使用最低支持版本编译，文档站仍使用当前 Vue。
    vue({ compiler: compilerVue33 as unknown as NonNullable<Parameters<typeof vue>[0]>['compiler'] }),
    // 库同时输出 ESM/CJS，从包根导入让 Element Plus 自行选择对应格式。
    Components({ dts: false, resolvers: [name => ['ElUpload', 'ElDialog', 'ElPopover', 'ElDropdown', 'ElDropdownMenu', 'ElDropdownItem', 'ElForm', 'ElFormItem', 'ElRow', 'ElCol', 'ElDivider', 'ElTable', 'ElTableColumn', 'ElPagination', 'ElSelect', 'ElOption', 'ElInput', 'ElCheckbox', 'ElRadioGroup', 'ElRadioButton'].includes(name) ? { name, from: 'element-plus' } : undefined] }),
    viteStaticCopy({ targets: [{ src: 'src/styles', dest: '.' }, { src: 'src/style.scss', dest: '.' }] }),
    {
      name: 'assert-external-peers',
      generateBundle(_, bundle) {
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== 'chunk') continue
          const bundled = Object.keys(chunk.modules).filter(id => /\/node_modules\/(?:vue\/|@vue\/(?:runtime|reactivity|shared)|element-plus\/)/.test(id.replace(/\\/g, '/')))
          if (bundled.length) this.error(`组件库不应内联 Vue / Element Plus：${bundled.join(', ')}`)
        }
      },
    },
  ],
  build: {
    // mavon-editor 的 UMD 包通过 require('vue') 读取 Vue 3 的命名导出。
    commonjsOptions: { esmExternals: ['vue'] },
    lib: {
      // preserveModules 仍会裁剪非入口中未被根模块引用的导出。
      entry: [
        'src/index.ts', 'src/directives/index.ts', 'src/tools/request/index.ts',
        ...components.map(({ slug }) => `src/components/${slug}/index.ts`),
        ...readdirSync('src/tools').filter(file => file.endsWith('.ts')).map(file => `src/tools/${file}`),
      ],
      formats: ['es', 'cjs'],
      fileName: (format, name) => `${name.replace(/^node_modules\/\.pnpm\/[^/]+\/node_modules\//, 'vendor/').replace(/^node_modules\//, 'vendor/')}.${format === 'es' ? 'mjs' : 'cjs'}`,
    },
    // build:lib 已清理目录并独立生成 .d.ts，避免 Rollup 与类型检查同时占用内存。
    outDir: libraryDir,
    emptyOutDir: false,
    cssCodeSplit: false,
    minify: false,
    rollupOptions: {
      external: ['vue', 'element-plus', /^element-plus\//],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        exports: 'named',
        globals: { vue: 'Vue', 'element-plus': 'ElementPlus' },
      },
    },
  },
})
