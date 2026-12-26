# 安装与引入

## 1. 安装

如果项目已经安装 **Vue 3.3.0+** 和 **Element Plus 2.5.0+**，直接安装组件库即可：

<InstallCommandDemo mode="existing" />

如果项目还没有 Vue 和 Element Plus，首次安装时一起添加：

<InstallCommandDemo mode="first-install" />

`dzs-ui` 的普通运行依赖（例如 Excel、加密和文档预览工具依赖）会由 npm、Yarn 或 pnpm 随包自动安装。Vue 和 Element Plus 是 peer dependencies，使用项目已有的实例，不会打入 `dzs-ui` 产物。支持 **Vue 3.3.0 及以上的 Vue 3 版本**，无需为了使用 dzs-ui 升级到 Vue 3.4。

组件库仓库自身的构建和文档开发需要 Node.js 20.19+；消费项目使用其现有构建工具支持的 Node.js 版本即可。安装包不会执行构建脚本。

老项目保留现有 Vue 版本，不必运行上面的命令升级全部依赖。Vue **3.3.0–3.3.6** 如需安装 Element Plus，可使用已验证的 **2.5.6**：

```sh
pnpm add dzs-ui element-plus@2.5.6
```

较新的 Element Plus 版本可能要求 Vue 3.3.7 或更高，安装时以它自身的 peerDependencies 为准。仅使用原生 `dzs-button` 的 JS 和独立 CSS 不会加载 Element Plus 运行时代码。

包发布前，可在本项目执行 `pnpm build:lib`、`pnpm pack:check`，然后在消费项目安装生成的 `.tgz` 文件。

## 本地整体复制验证

运行 `pnpm build:lib` 后，所有产物按当天日期放在 `dist/YYYYMMDD/`：

```text
dist/YYYYMMDD/
  dzs-ui/
    package.json
    README.md
    dist/
      components/
      tools/
      styles/
      theme-chalk/
      index.mjs
      index.d.ts
      style.css
  docs/
    index.html
  playground/
    index.html
```

将 `dist/YYYYMMDD/dzs-ui/` 整个复制到业务项目的 `node_modules/dzs-ui/`。业务项目先安装 `vue` 和 `element-plus`，复制后重启开发服务。下文的组件、工具和样式导入路径保持不变。

## 整体引入

```ts
import { createApp } from 'vue'
import DzsUI from 'dzs-ui'
import 'dzs-ui/dist/style.css'
import App from './app.vue'

createApp(App).use(DzsUI).mount('#app')
```

安装后直接在模板使用，有全局类型提示：

```vue
<template>
  <dzs-button type="primary" loading-text="提交中">提交</dzs-button>
</template>
```

## 按需引入

```vue
<script setup lang="ts">
import { DzsButton } from 'dzs-ui/dzs-button'
import 'dzs-ui/theme-chalk/dzs-button.css'
</script>

<template>
  <dzs-button type="primary">提交</dzs-button>
</template>
```

也支持 `dzs-ui/components/dzs-button`，以及 `app.use(DzsButton)`。注册名为 `DzsButton`，文件名、目录名及模板标签统一采用 `dzs-button`。

## 工具函数

```ts
import { debounce } from 'dzs-ui/tools/debounce'
import { setTheme } from 'dzs-ui/tools/color'
import * as dzsTools from 'dzs-ui/tools'

const save = debounce((text: string) => console.log(text), 300)
setTheme('#7254f3')
dzsTools.deepClone({ name: 'dzs-ui' })
```

## 样式方式一：CSS

无需安装 Sass。

```ts
import 'dzs-ui/dist/style.css'
import './custom.css'
```

```css
/* custom.css */
:root {
  --el-color-primary: #ff6b6b;
  --el-color-primary-light-3: #ff9797;
  --el-color-primary-light-5: #ffb5b5;
  --el-color-primary-light-7: #ffd3d3;
  --el-color-primary-light-8: #ffe1e1;
  --el-color-primary-light-9: #fff0f0;
  --el-color-primary-dark-2: #cc5656;
}
```

::: warning CSS 覆盖必须写在 import 之后
只覆盖主色会改变默认状态；悬停、禁用和激活状态还需要对应色阶。运行时可直接调用 `setTheme('#ff6b6b')` 一次更新全部色阶。
:::

## 样式方式二：SCSS

```sh
pnpm add -D sass
```

```scss
// src/styles/theme.scss
@forward 'dzs-ui/dist/style.scss' with (
  $dzs-color-primary: #ff6b6b,
  $dzs-border-radius-base: 6px
);
```

```ts
// main.ts
import './styles/theme.scss'
```

CSS 与 SCSS 入口二选一。SCSS 会自动生成主色的完整色阶。导入原生 Element Plus 的按需样式后，再导入自己的主题，或在 `main.ts` 中最后导入主题。

应用自己的其他 SCSS 文件可复用这些变量：

```scss
@use './theme.scss' as *;

.toolbar { gap: $dzs-spacing-md; }
```

不需要通过 `additionalData` 向整个应用重复注入包含 CSS 的主题文件；这会重复输出样式。组件库本身也不使用这种注入方式。

## TypeScript

消费项目的 `tsconfig.json` 使用 `moduleResolution: "bundler"`、`"node16"` 或 `"nodenext"`。旧的 `node` / `node10` 模式不能正确解析包的子路径导出。

全局安装时，确保 `main.ts` 的 `import DzsUI from 'dzs-ui'` 在 TypeScript 项目的 include 范围内。包入口会自动加载全局模板类型声明。

## 本地运行与部署

```sh
pnpm install
pnpm dev          # 调试实验室，http://127.0.0.1:5173
pnpm dev:doc      # 文档站，http://127.0.0.1:5174
pnpm build:lib
pnpm build:doc
```

文档输出到 `dist/YYYYMMDD/docs/`；调试页输出到 `dist/YYYYMMDD/playground/`。直接双击文档目录的 `index.html` 即可打开，样式、字体、页面与组件演示脚本全部内置，不需要启动服务。

可以只复制这一个 HTML，或将文档部署到 GitHub Pages、网站根目录和任意子目录，无需修改 `base`。GitHub Pages 同时上传 `.nojekyll`。菜单使用当前文件后的 `#/...` 切换页面，刷新仍留在同一个文件。

本地开发仍通过 `http://127.0.0.1:5174/` 访问，`pnpm preview:doc` 也保留用于 HTTP 预览。

本轮不包含自动发布或 GitHub Actions 配置。
