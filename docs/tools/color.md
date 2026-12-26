<script setup lang="ts">
import ThemeDemo from '../demos/theme-demo.vue'
import ColorDemo from '../demos/color-demo.vue'
</script>

# color 颜色工具

`color.ts` 包含颜色转换、混色和主题设置，统一放在此页面。

## 基础引入

```ts
import { hexToRgb, rgbToHex, mix, generateTheme, setTheme } from 'dzs-ui/tools/color'
```

## 颜色转换

<DemoBlock>
<ColorDemo variant="convert" />
<template #source>

```ts
import { hexToRgb, rgbToHex } from 'dzs-ui/tools/color'

hexToRgb('#409eff')                 // { r: 64, g: 158, b: 255 }
hexToRgb('#abc')                    // { r: 170, g: 187, b: 204 }
rgbToHex({ r: 64, g: 158, b: 255 }) // '#409eff'
```

</template>
</DemoBlock>

`hexToRgb` 接受三位或六位十六进制颜色，非法颜色抛出 `TypeError`。`rgbToHex` 将通道四舍五入并限制在 0–255，非有限数值抛出 `TypeError`。

## mix 混色

<DemoBlock>
<ColorDemo variant="mix" />
<template #source>

```ts
import { mix } from 'dzs-ui/tools/color'

mix('#409eff', '#ffffff', 0.9) // '#ecf5ff'
mix('#000000', '#ffffff', 0.5) // '#808080'
```

</template>
</DemoBlock>

第三个参数为第二种颜色的占比，默认 `0.5`，范围 `0–1`。非法比例抛出 `RangeError`。

## generateTheme 生成主题

<DemoBlock>
<ColorDemo variant="generate" />
<template #source>

```ts
import { generateTheme } from 'dzs-ui/tools/color'

const variables = generateTheme('#7254f3')
// --el-color-primary
// --el-color-primary-light-3 / -5 / -7 / -8 / -9
// --el-color-primary-dark-2
```

</template>
</DemoBlock>

返回完整 CSS 变量对象，不访问 DOM，可在 SSR 中使用。

## setTheme 应用主题

<DemoBlock>
<ThemeDemo />
<template #source>

```ts
import { setTheme } from 'dzs-ui/tools/color'

setTheme('#7254f3')

```

</template>
</DemoBlock>

默认目标为 `document.documentElement`，默认变量前缀 `--el-`。可通过 `target` 设置局部主题，或通过 `prefix` 适配其他变量前缀；没有 `document` 时安全跳过写入。

## API

| 方法 | 参数 | 返回值 |
| --- | --- | --- |
| hexToRgb | `hex: string` | `{ r: number; g: number; b: number }` |
| rgbToHex | `rgb: RGB` | `string` |
| mix | `first: string, second: string, weight = 0.5` | `string` |
| generateTheme | `primaryColor: string` | `Record<string, string>` |
| setTheme | `primaryColor: string, options?: { prefix?: string; target?: HTMLElement }` | `void` |
| setThemeColor | `string` 或 `{ color, name, generate }` | 规范化后的颜色 |
