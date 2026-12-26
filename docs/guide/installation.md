<script setup>
import InstallCommandDemo from '../demos/install-command-demo.vue'
import PackageInfo from '../.vitepress/theme/package-info.vue'
</script>

# 安装与引入

## 版本

dzs-ui 持续更新中，已发布版本以 [npm 包页面](https://www.npmjs.com/package/dzs-ui) 为准。

<PackageInfo :show-language-note="false" />

[组件开源地址](https://github.com/zsduan/zsduan-summary)

## 1. 安装

如果项目已经安装 **Vue 3.3.0+** 和 **Element Plus 2.5.0+**，直接安装组件库即可：

<InstallCommandDemo mode="existing" />

如果项目还没有 Vue 和 Element Plus，首次安装时一起添加：

<InstallCommandDemo mode="first-install" />

`dzs-ui` 的普通运行依赖会由 npm、Yarn 或 pnpm 随包自动安装。Excel 解析、Markdown 编辑器和 TinyMCE 已包含在构建产物中。Vue 和 Element Plus 是 peer dependencies，使用项目已有的实例，不会打入 `dzs-ui` 产物。支持 **Vue 3.3.0 及以上的 Vue 3 版本**。

### 国内网络安装

如果访问 npm 较慢，推荐使用 [npmmirror](https://npmmirror.com/)。可为本次安装指定镜像，保持全局设置不变：

```sh
pnpm add dzs-ui --registry=https://registry.npmmirror.com
```

也可以配置 npm 默认镜像：

```sh
npm config set registry https://registry.npmmirror.com
```

恢复官方源：

```sh
npm config set registry https://registry.npmjs.org/
```

::: tip 镜像同步与发布
镜像同步可能有延迟。如果找不到最新版本，改用 npm 官方源安装。发布包时请显式指定 `--registry=https://registry.npmjs.org/`。
:::


老项目保留现有 Vue 版本，不必运行上面的命令升级全部依赖。Vue **3.3.0–3.3.6** 如需安装 Element Plus，可使用已验证的 **2.5.6**：

```sh
pnpm add dzs-ui element-plus@2.5.6
```

较新的 Element Plus 版本可能要求 Vue 3.3.7 或更高，安装时以它自身的 peerDependencies 为准。仅使用原生 `dzs-button` 的 JS 和独立 CSS 不会加载 Element Plus 运行时代码。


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

## 主题样式

整体引入使用 `dzs-ui/dist/style.css`；按需引入使用组件对应的 `theme-chalk/*.css`。自定义 CSS 变量、SCSS 编译与运行时换色见[主题与色彩](./theme)。

## TypeScript

消费项目的 `tsconfig.json` 使用 `moduleResolution: "bundler"`、`"node16"` 或 `"nodenext"`。旧的 `node` / `node10` 模式不能正确解析包的子路径导出。

全局安装时，确保 `main.ts` 的 `import DzsUI from 'dzs-ui'` 在 TypeScript 项目的 include 范围内。包入口会自动加载全局模板类型声明。


仓库调试和本地复制见[本地开发](./development)，文档上线见[构建与部署](./deployment)。
