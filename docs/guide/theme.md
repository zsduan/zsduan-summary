# 主题与色彩

SCSS 变量使用 `$dzs-` 前缀，编译结果复用 Element Plus 的 `--el-` CSS 变量。两套组件共享同一份主色、色阶、基础圆角和字号。

## 基础引入

```ts
import { setTheme, generateTheme } from 'dzs-ui/tools/color'
```

## 运行时主题

选择颜色，文档导航和两组按钮会一起变化。

<DemoBlock>
<ThemeDemo />
<template #source>

```ts
import { setTheme, generateTheme } from 'dzs-ui/tools/color'

setTheme('#7254f3')
const variables = generateTheme('#7254f3')
// --el-color-primary
// --el-color-primary-light-3 / -5 / -7 / -8 / -9
// --el-color-primary-dark-2
```

</template>
</DemoBlock>

浅色按 `mix(primary, '#ffffff', N / 10)` 计算，深色按 `mix(primary, '#000000', 0.2)` 计算。所有 RGB 通道四舍五入到整数。

## 局部主题与 SSR

局部主题只影响指定区域，外面的按钮继续使用全站颜色。

<DemoBlock>
<ColorDemo variant="local" />
<template #source>

```ts
const container = document.querySelector<HTMLElement>('.workspace')
if (container) setTheme('#16a085', { target: container })

// SSR：generateTheme 是纯函数；setTheme 无 document 时跳过 DOM 写入。
const serverVariables = generateTheme('#16a085')
```

</template>
</DemoBlock>

目标区域内的组件自动继承主题。`prefix` 默认 `--el-`，自定义前缀仅供外部变量适配。

## 编译时主题

下方预览展示对应的主色、圆角和字号。

<DemoBlock>
<ColorDemo variant="scss" />
<template #source>

```scss
@forward 'dzs-ui/dist/style.scss' with (
  $dzs-color-primary: #7254f3,
  $dzs-border-radius-base: 6px,
  $dzs-font-size-base: 14px
);
```

</template>
</DemoBlock>

所有公开 SCSS 变量都有 `!default`，支持 `@forward ... with (...)`。使用 Sass 官方 `sass:color` 混色函数，不依赖 Element Plus 内部未公开的 Sass API。

CSS 与 SCSS 引入的完整步骤见[安装与引入](./installation)。
