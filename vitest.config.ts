import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [vue(), vueJsx(), Components({ dts: false, resolvers: [ElementPlusResolver({ importStyle: false })] })],
  test: {
    // 由 Vite 解析表单校验依赖，避免 Node 直接加载时的 CJS 默认导出差异。
    server: { deps: { inline: ['element-plus', 'async-validator'] } },
    css: { include: [/tinymce/, /mavon-editor/] },
    environment: 'happy-dom', include: ['tests/**/*.test.ts'], restoreMocks: true,
    pool: 'forks', maxWorkers: 1, minWorkers: 1, fileParallelism: false,
  },
})
