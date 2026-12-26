# dzs-ui

**English** · [简体中文](./README_ZH.md)

A Vue 3 component library and utility collection built with TypeScript and Element Plus. Supports global registration and individual imports.

[Documentation](https://zongjie.anran233.com/) · [GitHub Pages](https://zsduan.github.io/zsduan-summary/) · [npm](https://www.npmjs.com/package/dzs-ui) · [Source code](https://github.com/zsduan/zsduan-summary)

The documentation site is currently available in Chinese only. English documentation is in progress.

## Installation

If your project already has Vue 3.3+ and Element Plus 2.5+:

Choose one package manager:

```sh
npm install dzs-ui
yarn add dzs-ui
pnpm add dzs-ui
```

For a new project:

```sh
npm install dzs-ui vue element-plus
yarn add dzs-ui vue element-plus
pnpm add dzs-ui vue element-plus
```

Vue and Element Plus are peer dependencies supplied by your application. Check the Vue version requirements of your chosen Element Plus release.

For slow connections to npm in mainland China, use a registry mirror for this installation:

```sh
npm install dzs-ui --registry=https://registry.npmmirror.com
pnpm add dzs-ui --registry=https://registry.npmmirror.com
```

For Yarn 1, use `yarn add dzs-ui --registry=https://registry.npmmirror.com`. For Yarn 2+, first run `yarn config set npmRegistryServer https://registry.npmmirror.com`, then `yarn add dzs-ui`. Restore the official registry with `yarn config set npmRegistryServer https://registry.npmjs.org/` when needed.

Mirrors may lag behind npm. Use the official npm registry to install the latest release or publish a package.

## Quick start

Register all components and import the stylesheet:

```ts
import { createApp } from 'vue'
import DzsUI from 'dzs-ui'
import 'dzs-ui/dist/style.css'
import App from './App.vue'

createApp(App).use(DzsUI).mount('#app')
```

Or import a component and its styles individually:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from 'dzs-ui/dzs-button'
import 'dzs-ui/theme-chalk/dzs-button.css'

const loading = ref(false)
</script>

<template>
  <dzs-button type="primary" :loading="loading" loading-text="Submitting">
    <template #icon-left>＋</template>
    Submit
    <template #icon-right>→</template>
  </dzs-button>
</template>
```

JavaScript entries do not import CSS automatically. See the documentation for props, events, slots, and interactive examples.

## Components and utilities

Includes Button, Markdown, Editor, UploadImg, UploadFile, HeaderButton, Dialog, Form, Table, ArticleItem, Backtop, IdentifyingCode, IpInput, NoticeBar, PullToRefresh, LicensePlateKeyboard, QrCode, and SlideVerification.

Markdown and TinyMCE assets are bundled locally and loaded on demand. The self-hosted TinyMCE setup does not require a Tiny Cloud API key. Vue and Element Plus are excluded from the library bundle.

```ts
import { debounce, deepClone, guid } from 'dzs-ui/tools'
import { getCalendar } from 'dzs-ui/tools/calendar'

const save = debounce((value: string) => console.log(value), 300)
const copied = deepClone({ name: 'dzs-ui' })
const id = guid()
```

Utilities cover debounce, throttle, deep cloning, theme colors, search, sorting, calendars, Excel files, encryption, the clipboard, notifications, file chunks, Fetch, SignalR, WebSocket, and SSE.

## Theming

Use `dzs-ui/dist/style.css` for ready-to-use styles. For compile-time customization, install Sass and import your own SCSS entry instead of the CSS file:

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

To change the theme at runtime, import `setTheme` from `dzs-ui/tools/color` and call `setTheme('#ff6b6b')`.

## Development and builds

Requires Node.js 20.19+ and pnpm.

```sh
pnpm install
pnpm dev          # Component playground
pnpm dev:doc      # Documentation site
pnpm build        # Library
pnpm build:play   # Playground
pnpm build:doc    # Both documentation variants
```

```text
dist/YYYYMMDD/
├─ dzs-ui/       # npm package: package.json, both READMEs, LICENSE, dist/
├─ docs/         # Root-domain documentation
├─ docs-github/  # GitHub Pages project documentation
└─ playground/   # Component playground
```

Upload the complete documentation directory. The root-domain build uses regular page URLs; the GitHub Pages build uses `/zsduan-summary/` and hash routing. Preview builds over HTTP.

## Publishing

```sh
pnpm build
pnpm pack:check
```

After logging in to npm, publish from the generated `dist/YYYYMMDD/dzs-ui/` directory:

```sh
npm publish --access public --registry=https://registry.npmjs.org/
```

The repository root is private and is not the publishable package. Use a new version for each release.

## License and links

MIT · Copyright (c) 2026 zsduan. Bundled third-party software retains its respective licenses.

[My open-source projects](https://gitee.com/zsduan/) · [Component source](https://github.com/zsduan/zsduan-summary) · [My blog](https://anran233.com)
