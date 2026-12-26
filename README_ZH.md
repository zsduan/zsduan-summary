# dzs-ui

[English](./README.md) · **简体中文**

基于 Vue 3、TypeScript 和 Element Plus 的组件库与工具函数集。组件使用 `dzs-` 命名，支持全局安装和按需导入。

[在线文档](https://zongjie.anran233.com/) · [GitHub Pages 文档](https://zsduan.github.io/zsduan-summary/)

[npm 包](https://www.npmjs.com/package/dzs-ui) · [开源地址](https://github.com/zsduan/zsduan-summary)

英文文档正在适配中，目前仅提供中文文档站。

## 安装

项目已安装 Vue 3.3+ 和 Element Plus 2.5+ 时：

根据使用的包管理器选择其中一条命令：

```sh
npm install dzs-ui
yarn add dzs-ui
pnpm add dzs-ui
```

新项目可一起安装：

```sh
npm install dzs-ui vue element-plus
yarn add dzs-ui vue element-plus
pnpm add dzs-ui vue element-plus
```

Vue 和 Element Plus 由业务项目提供，作为 peer dependencies 使用。库支持 Vue 3.3 及以上版本。

如果访问 npm 较慢，可以临时使用 npmmirror：

```sh
npm install dzs-ui --registry=https://registry.npmmirror.com
pnpm add dzs-ui --registry=https://registry.npmmirror.com
```

Yarn 1 可执行 `yarn add dzs-ui --registry=https://registry.npmmirror.com`。Yarn 2+ 先执行 `yarn config set npmRegistryServer https://registry.npmmirror.com`，再执行 `yarn add dzs-ui`；需要恢复官方源时执行 `yarn config set npmRegistryServer https://registry.npmjs.org/`。

也可以用 `npm config set registry https://registry.npmmirror.com` 设置 npm 镜像源。镜像同步可能有延迟，最新版本以 npm 官方仓库为准；发布时使用官方源。

## 快速开始

全局注册组件并引入完整样式：

```ts
import { createApp } from 'vue'
import DzsUI from 'dzs-ui'
import 'dzs-ui/dist/style.css'
import App from './App.vue'

createApp(App).use(DzsUI).mount('#app')
```

也可以单独导入组件和样式：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from 'dzs-ui/dzs-button'
import 'dzs-ui/theme-chalk/dzs-button.css'

const loading = ref(false)
</script>

<template>
  <dzs-button type="primary" :loading="loading" loading-text="提交中">
    <template #icon-left>＋</template>
    提交
    <template #icon-right>→</template>
  </dzs-button>
</template>
```

组件入口不会自动加载 CSS。组件属性、事件、插槽和交互示例见在线文档。

## 组件

Button、Markdown、Editor、UploadImg、UploadFile、HeaderButton、Dialog、Form、Table、ArticleItem、Backtop、IdentifyingCode、IpInput、NoticeBar、PullToRefresh、LicensePlateKeyboard、QrCode 和 SlideVerification。

Markdown 编辑器与 TinyMCE 资源随包本地化并按需加载。TinyMCE 使用本地自托管模式，不需要 Tiny Cloud API key。Vue 和 Element Plus 不会打入库产物。

## 工具函数

可以从统一入口或独立子路径导入：

```ts
import { debounce, deepClone, guid, fetchRequest } from 'dzs-ui/tools'
import { getCalendar } from 'dzs-ui/tools/calendar'

const save = debounce((value: string) => console.log(value), 300)
const copied = deepClone({ name: 'dzs-ui' })
const id = guid()
```

包含防抖节流、深拷贝、颜色主题、搜索与排序、日期日历、Excel 读写、加密、剪贴板、通知、文件分片、请求、SignalR、WebSocket 和 SSE 等。完整清单与返回值说明见文档站的“工具函数”。

## 主题

默认引入 CSS：

```ts
import 'dzs-ui/dist/style.css'
```

如需编译时自定义 Sass 变量，安装 Sass 后使用 SCSS 入口，不要同时引入 CSS：

```sh
npm install -D sass
yarn add -D sass
pnpm add -D sass
```

```scss
@forward 'dzs-ui/dist/style.scss' with (
  $dzs-color-primary: #ff6b6b,
  $dzs-border-radius-base: 6px
);
```

运行时也可以调用 `setTheme('#ff6b6b')` 同步主题色阶。

## 本地开发与构建

需要 Node.js 20.19+ 和 pnpm。

```sh
pnpm install
pnpm dev          # playground
pnpm dev:doc      # 文档站
pnpm build        # 组件库
pnpm build:play   # playground
pnpm build:doc    # 两套文档站
```

构建产物按日期放在 `dist/YYYYMMDD/`：

```text
dist/YYYYMMDD/
├─ dzs-ui/       # npm 包：package.json、README.md、README_ZH.md、LICENSE、dist/
├─ docs/         # 根域名部署版
├─ docs-github/  # GitHub Pages 项目子路径版
└─ playground/   # 本地组件调试页
```

## 发布到 npm

先构建并生成本地 tarball：

```sh
pnpm build
pnpm pack:check
```

然后在生成的包目录发布。仓库根目录是私有项目，不能从根目录发布：

```powershell
cd E:\zsduan-ui\dist\YYYYMMDD\dzs-ui
npm publish --access public
```

发布前先登录 npm，并确认包名和版本可用。许可证为 MIT，包名为 `dzs-ui`。

## 许可证与链接

MIT · Copyright (c) 2026 zsduan。包内第三方软件仍遵循各自许可证。

[我的开源项目](https://gitee.com/zsduan/) · [组件开源地址](https://github.com/zsduan/zsduan-summary) · [我的博客](https://anran233.com)
