<script setup lang="ts">
import DirectiveVersionDemo from '../demos/directive-version-demo.vue'
</script>

# 版本控制

`v-version` 根据当前应用版本和元素声明的最低版本控制显示。低于所需版本时隐藏元素；`isDev: true` 时全部显示。默认隐藏 `dev` 和 `alpha` 后缀版本。

## 初始化配置

在 `main.ts` 中创建插件时传入以下选项。这些是应用级配置，`v-version` 本身只接收元素所需的最低版本。

| 初始化选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `currentVersion` | `string` | `'1.0.0'` | 当前应用版本，支持 `v2.1.0` 等写法；按数字段比较主版本号 |
| `isDev` | `boolean` | `false` | 为 `true` 时全部显示，跳过版本比较和后缀隐藏规则 |
| `suffixRules` | `DzsVersionSuffixRule[]` | 见下方默认规则表 | 按顺序匹配元素声明版本的后缀；传入后替换整组默认规则 |
| `debug` | `boolean` | `false` | 兼容保留项，目前不会输出调试日志 |

默认后缀规则：

| `name` | `desc` | 默认 `isHide` | 行为 |
| --- | --- | --- | --- |
| `dev` | 开发版 | `true` | 非开发模式下隐藏 |
| `alpha` | 内测版 | `true` | 非开发模式下隐藏 |
| `beta` | 测试版 | `false` | 继续比较主版本，满足最低版本才显示 |
| `rc` | 预发布 | `false` | 继续比较主版本，满足最低版本才显示 |

### main.ts 完整注册示例

```ts
import { createApp } from 'vue'
import App from './App.vue'
import { createVersionControlPlugin } from 'dzs-ui/directives'

const app = createApp(App)

app.use(createVersionControlPlugin({
  currentVersion: '2.1.0',
  isDev: false,
  suffixRules: [
    { name: 'dev', desc: '开发版', isHide: true },
    { name: 'alpha', desc: '内测版', isHide: true },
    { name: 'beta', desc: '测试版', isHide: false },
    { name: 'rc', desc: '预发布', isHide: false },
  ],
}))

app.mount('#app')
```

如果已使用完整组件库 `app.use(DzsUI)` 或 `app.use(DzsDirectives)`，请将上述版本插件放在它们**之后**注册，让自定义配置覆盖默认版本指令。需要开发环境全部显示时，可设置 `isDev: import.meta.env.DEV`。

### 在组件中使用

以下示例对应上面的当前版本 `2.1.0`，不需要在每个组件里重复注册：

```vue
<template>
  <div v-version="'2.0.0'">显示：当前版本已经达到 2.0.0</div>
  <div v-version="'2.1.0'">显示：当前版本正好是 2.1.0</div>
  <div v-version="'2.2.0'">隐藏：当前版本还没有达到 2.2.0</div>
  <div v-version="'2.1.0-alpha.1'">隐藏：匹配 alpha 隐藏规则</div>
  <div v-version="'2.1.0-beta.1'">显示：beta 允许展示，且主版本满足要求</div>
</template>
```

## 交互示例

切换演示版本或开发模式，观察下方条目的显隐。演示在本组件内注册指令，不会影响其他页面。

<DemoBlock>
<ClientOnly><DirectiveVersionDemo /></ClientOnly>
<template #source>

```vue
<div v-version="'1.0.0'">基础功能</div>
<div v-version="'1.1.0'">新增功能</div>
<div v-version="'1.0.0-alpha.1'">Alpha 功能</div>
```

</template>
</DemoBlock>

## 指令参数

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 指令绑定值 | `string` | — | 元素要求的最低版本，例如 `'2.1.0'` |

版本后缀规则字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | `string` | 后缀名称，如 `alpha` |
| `desc` | `string` | 可选说明文字 |
| `isHide` | `boolean` | 是否无条件隐藏该后缀版本 |

`suffixRules` 可自定义 `{ name, desc?, isHide? }[]`。版本比较按数字段比较主版本；版本低于要求时隐藏。单独注册时可使用 `createVersionDirective(options)`。原生页面可调用 `initNativeVersionControl(options)` 处理已有 `[data-version]` 元素；模块导入不会自动扫描页面。
