// vitest.config.ts
import { defineConfig } from "file:///E:/zsduan-ui/node_modules/.pnpm/vitest@2.1.9_@types+node@22_be0174959bfa9267e08c72420d23fc95/node_modules/vitest/dist/config.js";
import vue from "file:///E:/zsduan-ui/node_modules/.pnpm/@vitejs+plugin-vue@5.2.4_vi_8a47432a9be4a4e1f5527cb420888e16/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import vueJsx from "file:///E:/zsduan-ui/node_modules/.pnpm/@vitejs+plugin-vue-jsx@4.2._f4d855518b940426bd1fedccdd641c45/node_modules/@vitejs/plugin-vue-jsx/dist/index.mjs";
import Components from "file:///E:/zsduan-ui/node_modules/.pnpm/unplugin-vue-components@0.2_7b2bed9a8c3f54f96e015bd7e2d40da4/node_modules/unplugin-vue-components/dist/vite.js";
import { ElementPlusResolver } from "file:///E:/zsduan-ui/node_modules/.pnpm/unplugin-vue-components@0.2_7b2bed9a8c3f54f96e015bd7e2d40da4/node_modules/unplugin-vue-components/dist/resolvers.js";
var vitest_config_default = defineConfig({
  plugins: [vue(), vueJsx(), Components({ dts: false, resolvers: [ElementPlusResolver({ importStyle: false })] })],
  test: {
    // 由 Vite 解析表单校验依赖，避免 Node 直接加载时的 CJS 默认导出差异。
    server: { deps: { inline: ["element-plus", "async-validator"] } },
    css: { include: [/tinymce/, /mavon-editor/] },
    environment: "happy-dom",
    include: ["tests/**/*.test.ts"],
    restoreMocks: true,
    pool: "forks",
    maxWorkers: 1,
    minWorkers: 1,
    fileParallelism: false
  }
});
export {
  vitest_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZXN0LmNvbmZpZy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkU6XFxcXHpzZHVhbi11aVwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRTpcXFxcenNkdWFuLXVpXFxcXHZpdGVzdC5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0U6L3pzZHVhbi11aS92aXRlc3QuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZXN0L2NvbmZpZydcbmltcG9ydCB2dWUgZnJvbSAnQHZpdGVqcy9wbHVnaW4tdnVlJ1xuaW1wb3J0IHZ1ZUpzeCBmcm9tICdAdml0ZWpzL3BsdWdpbi12dWUtanN4J1xuaW1wb3J0IENvbXBvbmVudHMgZnJvbSAndW5wbHVnaW4tdnVlLWNvbXBvbmVudHMvdml0ZSdcbmltcG9ydCB7IEVsZW1lbnRQbHVzUmVzb2x2ZXIgfSBmcm9tICd1bnBsdWdpbi12dWUtY29tcG9uZW50cy9yZXNvbHZlcnMnXG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XG4gIHBsdWdpbnM6IFt2dWUoKSwgdnVlSnN4KCksIENvbXBvbmVudHMoeyBkdHM6IGZhbHNlLCByZXNvbHZlcnM6IFtFbGVtZW50UGx1c1Jlc29sdmVyKHsgaW1wb3J0U3R5bGU6IGZhbHNlIH0pXSB9KV0sXG4gIHRlc3Q6IHtcbiAgICAvLyBcdTc1MzEgVml0ZSBcdTg5RTNcdTY3OTBcdTg4NjhcdTUzNTVcdTY4MjFcdTlBOENcdTRGOURcdThENTZcdUZGMENcdTkwN0ZcdTUxNEQgTm9kZSBcdTc2RjRcdTYzQTVcdTUyQTBcdThGN0RcdTY1RjZcdTc2ODQgQ0pTIFx1OUVEOFx1OEJBNFx1NUJGQ1x1NTFGQVx1NURFRVx1NUYwMlx1MzAwMlxuICAgIHNlcnZlcjogeyBkZXBzOiB7IGlubGluZTogWydlbGVtZW50LXBsdXMnLCAnYXN5bmMtdmFsaWRhdG9yJ10gfSB9LFxuICAgIGNzczogeyBpbmNsdWRlOiBbL3RpbnltY2UvLCAvbWF2b24tZWRpdG9yL10gfSxcbiAgICBlbnZpcm9ubWVudDogJ2hhcHB5LWRvbScsIGluY2x1ZGU6IFsndGVzdHMvKiovKi50ZXN0LnRzJ10sIHJlc3RvcmVNb2NrczogdHJ1ZSxcbiAgICBwb29sOiAnZm9ya3MnLCBtYXhXb3JrZXJzOiAxLCBtaW5Xb3JrZXJzOiAxLCBmaWxlUGFyYWxsZWxpc206IGZhbHNlLFxuICB9LFxufSlcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBOE4sU0FBUyxvQkFBb0I7QUFDM1AsT0FBTyxTQUFTO0FBQ2hCLE9BQU8sWUFBWTtBQUNuQixPQUFPLGdCQUFnQjtBQUN2QixTQUFTLDJCQUEyQjtBQUVwQyxJQUFPLHdCQUFRLGFBQWE7QUFBQSxFQUMxQixTQUFTLENBQUMsSUFBSSxHQUFHLE9BQU8sR0FBRyxXQUFXLEVBQUUsS0FBSyxPQUFPLFdBQVcsQ0FBQyxvQkFBb0IsRUFBRSxhQUFhLE1BQU0sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO0FBQUEsRUFDL0csTUFBTTtBQUFBO0FBQUEsSUFFSixRQUFRLEVBQUUsTUFBTSxFQUFFLFFBQVEsQ0FBQyxnQkFBZ0IsaUJBQWlCLEVBQUUsRUFBRTtBQUFBLElBQ2hFLEtBQUssRUFBRSxTQUFTLENBQUMsV0FBVyxjQUFjLEVBQUU7QUFBQSxJQUM1QyxhQUFhO0FBQUEsSUFBYSxTQUFTLENBQUMsb0JBQW9CO0FBQUEsSUFBRyxjQUFjO0FBQUEsSUFDekUsTUFBTTtBQUFBLElBQVMsWUFBWTtBQUFBLElBQUcsWUFBWTtBQUFBLElBQUcsaUJBQWlCO0FBQUEsRUFDaEU7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
