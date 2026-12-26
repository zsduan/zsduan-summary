import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import Components from 'unplugin-vue-components/vite'
import { playgroundDir } from './scripts/build-paths'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  root: 'playground',
  publicDir: '../docs/public',
  plugins: [vue(), vueJsx(), Components({ dts: false, resolvers: [ElementPlusResolver({ importStyle: 'css' })] })],
  server: { port: 5173, fs: { allow: ['..'] } },
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
  build: { outDir: playgroundDir, emptyOutDir: true },
})
