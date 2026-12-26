# dzs-ui 组件库搭建需求文档（给 Codex 的完整提示词）

> 用途：直接复制本文全文交给 Codex，作为搭建 dzs-ui 组件库的唯一需求依据。
> 说明：第十三章「CI/CD 自动发布」本轮暂缓实施，内容保留备查，不要执行。

---

## 一、项目定位

从零搭建一个基于 **Vue 3 + TypeScript + element-plus** 的二次封装组件库，包名 **dzs-ui**。

- **不是**从零实现组件，而是包装 element-plus，统一团队样式 + 注入业务逻辑
- 同时提供**工具函数库**（防抖、节流、深拷贝、主题色生成等），每个功能独立成文件、可单独按需导入
- 支持**按需导入**，用户只引入用到的组件或工具，不打包全量代码
- 提供完整的**类型提示**（.d.ts）
- 提供 **CSS 与 SCSS 双样式产物**，用户可选其一
- 配套**文档站**（VitePress）

### 命名约定（全局统一，不要混用）

| 场景 | 形式 | 示例 |
|---|---|---|
| 包名 | dzs-ui | import from 'dzs-ui' |
| 组件标签名 | dzs- 前缀短横线 | <dzs-button> |
| 组件注册名 | Dzs + PascalCase | DzsButton |
| 组件文件名 | Dzs + PascalCase | DzsButton.vue |
| 全局类型声明 | dzs- 前缀 | declare module 中的 dzs-button |
| SCSS 变量前缀 | $dzs- | $dzs-color-primary |
| CSS 变量前缀 | 复用 element-plus 的 --el- | --el-color-primary |

技术栈：Vue 3.4+ / TypeScript 5 / Vite 5 / SCSS / VitePress / pnpm

---

## 二、依赖策略（必须严格遵守）

`vue` 和 `element-plus` 都是**外部依赖，绝对不能被打进产物**：

```json
{
  "peerDependencies": {
    "vue": "^3.4.0",
    "element-plus": "^2.5.0"
  },
  "devDependencies": {
    "vue": "^3.4.0",
    "element-plus": "^2.5.0",
    "typescript": "^5.4.0",
    "vite": "^5.2.0",
    "vite-plugin-dts": "^3.9.0",
    "vite-plugin-static-copy": "^1.0.0",
    "sass": "^1.72.0",
    "vitepress": "^1.0.0"
  }
}
```

`vite.config.ts` 的 `rollupOptions`：

```ts
external: ['vue', 'element-plus', /^element-plus\//],
output: {
  globals: { vue: 'Vue', 'element-plus': 'ElementPlus' }
}
```

`/^element-plus\//` 这个正则必须有，否则 `import 'element-plus/es/components/button/style/css'` 这类子路径会被打进去。

**验证标准**：打包后 `grep -r "element-plus" dist/` 不能出现 element-plus 的源码。

---

## 三、目录结构

```
dzs-ui/
├── src/
│   ├── components/          # 组件
│   │   └── button/
│   │       ├── DzsButton.vue
│   │       ├── index.ts     # 导出 + install
│   │       └── types.ts     # props 类型
│   │   
│   │  
│   ├── tools/               # 工具函数（每个独立文件）
│   │   ├── debounce.ts
│   │   ├── throttle.ts
│   │   ├── deepClone.ts
│   │   ├── color.ts         # 主题色生成
│   │   └── index.ts
│   ├── styles/
│   │   ├── var.scss         # 所有变量，全部 !default
│   │   ├── mixins.scss
│   │   ├── functions.scss
│   │   ├── index.scss       # 样式总入口
│   │   └── components/
│   │       └── dzs-button.scss
│   ├── types/
│   │   └── element.ts       # element-plus 类型中转
│   └── index.ts             # 库总入口
├── docs/                    # VitePress 文档站
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 四、打包配置要求

### 4.1 保持模块结构（按需导入的前提）

```ts
build: {
  lib: {
    entry: ['src/index.ts', 'src/tools/index.ts'],
    formats: ['es', 'cjs'],
  },
  rollupOptions: {
    preserveModules: true,        // 关键：不合并，保持目录结构
    preserveModulesRoot: 'src',
    external: ['vue', 'element-plus', /^element-plus\//],
  },
  cssCodeSplit: false,            // 样式合并成一个文件
}
```

### 4.2 关于 TS 打包产物的说明

TS 工具函数（如 `src/tools/debounce.ts`）打包后产出的是**两份文件**，这是正常且必需的：

| 产物 | 作用 |
|---|---|
| `dist/tools/debounce.mjs` | 编译后的 JS，运行时加载 |
| `dist/tools/debounce.d.ts` | 类型声明，编辑器提示与 tsc 检查用 |

类型信息在编译期被完全擦除，运行时不存在，所以 .d.ts 必须随包发布。

### 4.3 类型声明生成

用 `vite-plugin-dts`，**不要开 `rollupTypes: true`**，这样才会按源码结构生成对应的 .d.ts：

```
dist/components/button/DzsButton.d.ts
dist/tools/debounce.d.ts
```

### 4.4 SCSS 源码复制

构建结束后把 `src/styles/` 整个目录复制到 `dist/styles/`，用 `vite-plugin-static-copy` 实现。

生成 `dist/style.scss` 作为 SCSS 入口：

```scss
@forward './styles/var.scss';
@forward './styles/mixins.scss';
@use './styles/index.scss';
```

---

## 五、package.json exports 配置

```json
{
  "name": "dzs-ui",
  "version": "0.1.0",
  "type": "module",
  "main": "./dist/index.cjs",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./tools/*": {
      "types": "./dist/tools/*.d.ts",
      "import": "./dist/tools/*.mjs",
      "require": "./dist/tools/*.cjs"
    },
    "./components/*": {
      "types": "./dist/components/*/index.d.ts",
      "import": "./dist/components/*/index.mjs"
    },
    "./dist/style.css": "./dist/style.css",
    "./dist/style.scss": "./dist/style.scss",
    "./styles/*": "./dist/styles/*",
    "./theme": {
      "sass": "./dist/style.scss"
    }
  },
  "files": ["dist"],
  "repository": {
    "type": "git",
    "url": "git+https://github.com/你的用户名/dzs-ui.git"
  },
  "publishConfig": {
    "access": "public",
    "registry": "https://registry.npmjs.org/"
  }
}
```

注意事项：

- `publishConfig.registry` 结尾的**斜杠不能省**，缺了会导致后续 OIDC 鉴权失效
- `files: ["dist"]` 是白名单，必须写，否则配置文件、测试脚本都会被打进包
- `exports` 字段一旦存在就完全覆盖 `main` / `module` / `types`，所有子路径必须逐条列清，漏一条就会报 `ERR_PACKAGE_PATH_NOT_EXPORTED`
- 消费方 `tsconfig.json` 的 `moduleResolution` 必须是 `bundler` / `node16` / `nodenext` 之一，老的 `node`（node10）模式无法解析 `dzs-ui/tools/debounce` 这种子路径，这条要写进 README

---

## 六、组件封装规范

每个组件必须做到：

1. `v-bind="$attrs"` 透传所有未声明的 props 到底层 el- 组件
2. `inheritAttrs: false`，避免属性重复渲染到根元素
3. 事件合并：先调用 props 传入的 handler，再 emit 自己的事件
4. 所有 slot 透传，包括动态 slot
5. props 用 `defineProps<T>()` + `withDefaults` 声明
6. 组件注册名统一 `Dzs` 前缀，模板中使用 `dzs-` 短横线形式

### 先实现这 3 个示例组件

| 组件 | 包装 | 新增能力 |
|---|---|---|
| `DzsButton` / `<dzs-button>` | `ElButton` | 新增 `loadingText` prop |
| `DzsInput` / `<dzs-input>` | `ElInput` | `clearable` 默认 `true` |

### 全局类型声明（让模板里直接有提示）

```ts
// src/types/global.d.ts
declare module 'vue' {
  export interface GlobalComponents {
    DzsButton: typeof import('dzs-ui')['DzsButton']
    DzsInput: typeof import('dzs-ui')['DzsInput']
    DzsTable: typeof import('dzs-ui')['DzsTable']
  }
}
export {}
```

---

## 七、样式丢失防护（关键，必踩的坑）

### 7.1 禁止在 .vue 里直接 import element-plus 组件值

会导致 `unplugin-vue-components` 自动导入失效、样式不注入。需要类型时用单独文件中转：

```ts
// src/types/element.ts
import type { ElInput, ElSelect } from 'element-plus'
export type ElInputType = InstanceType<typeof ElInput>
export type ElSelectType = InstanceType<typeof ElSelect>
```

```vue
<!-- 组件里只 import type，不 import 值 -->
<script setup lang="ts">
import type { ElInputType } from '@/types/element'
const inputRef = ref<ElInputType>()
</script>
```

### 7.2 函数式组件样式必须手动引入

`ElMessage` / `ElMessageBox` / `ElNotification` / `ElLoading` 不经过模板渲染，按需导入时样式必然丢失，在 `src/styles/index.scss` 补：

```scss
@import 'element-plus/theme-chalk/el-message.css';
@import 'element-plus/theme-chalk/el-message-box.css';
@import 'element-plus/theme-chalk/el-notification.css';
@import 'element-plus/theme-chalk/el-loading.css';
```

### 7.3 禁止引入全量样式

不要 `import 'element-plus/dist/index.css'`，会污染用户项目。

---

## 八、SCSS 变量规范

### 8.1 所有变量必须带 !default

不加的话用户用 `@forward ... with (...)` 覆盖时会报错或静默失效。

```scss
// src/styles/var.scss
@use 'element-plus/theme-chalk/src/common/var.scss' as el;

$dzs-color-primary: #409eff !default;
$dzs-color-success: #67c23a !default;
$dzs-color-warning: #e6a23c !default;
$dzs-color-danger:  #f56c6c !default;

$dzs-border-radius-base: 4px !default;
$dzs-font-size-base: 14px !default;
$dzs-spacing-sm: 8px !default;
$dzs-spacing-md: 12px !default;

// 从 element-plus 派生色阶
$dzs-color-primary-light-3: el.color.mix($dzs-color-primary, #fff, 30%) !default;
$dzs-color-primary-light-9: el.color.mix($dzs-color-primary, #fff, 90%) !default;
$dzs-color-primary-dark-2:  el.color.mix($dzs-color-primary, #000, 20%) !default;
```

### 8.2 语法强制要求

- **全部用 `@use` / `@forward`，禁止 `@import`**（Dart Sass 已废弃，3.0 移除）
- 组件样式文件顶部 `@use '../var.scss' as *;`
- **不要用 `additionalData` 给组件库自身构建注入变量**，会导致 Module loop 循环依赖

---

## 九、主题系统

### 9.1 复用 element-plus 的 CSS 变量体系

**不要自定义 `--dzs-` 前缀的 CSS 变量**，直接复用 `--el-`，保证 dzs-ui 的组件和用户项目里的 el- 组件主题同步，不会出现「我的按钮变色了、他的没变」的割裂感。

SCSS 层保留 `$dzs-` 前缀（编译期变量，用于内部计算），CSS 层输出 `--el-`。

### 9.2 主题工具函数

`src/tools/color.ts`：

```ts
export function setTheme(
  primaryColor: string,
  options?: {
    prefix?: string        // 默认 '--el-'
    target?: HTMLElement   // 默认 document.documentElement
  }
): void

export function generateTheme(primaryColor: string): Record<string, string>
```

生成的变量名必须是 element-plus 的命名：

```
--el-color-primary
--el-color-primary-light-3 / -5 / -7 / -8 / -9
--el-color-primary-dark-2
```

色阶算法（与 element-plus 对齐，便于迁移）：

- `light-N = mix(primary, #ffffff, N/10)`
- `dark-2  = mix(primary, #000000, 0.2)`

---

## 十、工具函数要求

每个工具函数**独立成文件**，单独导出，支持按需导入。

必须实现：

| 文件 | 导出 | 说明 |
|---|---|---|
| `debounce.ts` | `debounce` | 支持 leading / trailing / maxWait |
| `throttle.ts` | `throttle` | 支持 leading / trailing |
| `deepClone.ts` | `deepClone` | 处理循环引用、Date、RegExp、Map、Set |
| `color.ts` | `setTheme` `generateTheme` `mix` `hexToRgb` `rgbToHex` | 主题色相关 |

所有函数必须有完整的 TypeScript 泛型签名和 JSDoc 注释（`@param` / `@returns` / `@example`），保证消费方 IDE 自动补全质量。

---

## 十一、使用方式（文档与 README 必须全部演示）

### 11.1 组件引入：整体 vs 按需

```ts
// 整体引入
import DzsUI from 'dzs-ui'
import 'dzs-ui/dist/style.css'
app.use(DzsUI)
```

```vue
<!-- 整体引入后模板直接用，无需 import，且有类型提示 -->
<dzs-button type="primary" loading-text="提交中">提交</dzs-button>
```

```ts
// 按需引入单个组件
import { DzsButton } from 'dzs-ui/dzs-button'
import 'dzs-ui/theme-chalk/dzs-button.css'
```

```text
dzs-button 请使用 E:\my-Blog\admin\src\components\dzs-button\index.vue 这个进行参考
```

### 11.2 工具函函数

```ts
// 按需导入工具函数
import { debounce } from 'dzs-ui/tools/debounce'
import { setTheme } from 'dzs-ui/tools/color'
// 也可以整体导入
import * as dzsTools from 'dzs-ui/tools'
```

### 11.3 样式：CSS 与 SCSS 二选一

**方式一：CSS（无需装 sass）**

```ts
// main.ts
import 'dzs-ui/dist/style.css'
```

```css
/* 自己的样式文件，必须写在上面那行之后，否则被默认值覆盖 */
:root { --el-color-primary: #ff6b6b; }
```

**方式二：SCSS（需要装 sass）**

```scss
// src/styles/theme.scss
@forward 'dzs-ui/dist/style.scss' with (
  $dzs-color-primary: #ff6b6b
);
```

```ts
// main.ts —— 注意不要再 import style.css
import './styles/theme.scss'
```

若用户同时用了 element-plus 且要统一主题，还需配 vite：

```ts
css: {
  preprocessorOptions: {
    scss: {
      additionalData: '@use "@/styles/theme.scss" as *;'
    }
  }
}
```

---

## 十二、文档站（VitePress）

`docs/` 目录，要求：

1. 每个组件一个页面，含**可交互 demo** + API 表格（props / events / slots / exposes）
2. 工具函数单独章节，每个函数有示例代码
3. **主题色切换 demo**：切换时全站（含 el- 原生组件）同步变色
4. 必须演示**与原生 el- 组件混用时主题一致**的效果
5. 安装章节写清 11.3 的两种样式引入方式，并醒目标注「CSS 覆盖必须写在 import 之后」
6. 文档站部署用 hash 模式，保证 GitHub Pages 子路径下刷新不 404
7. npm run dev:doc 运行后我可以看到文档站
8. npm run build:doc 可以打包文档站

---

## 十三、CI/CD 自动发布（本轮暂缓，内容保留备查，不要实施）

> 本章暂缓。当前阶段先手动 `npm publish` 发布，等 GitHub Actions 的操作流程熟悉后再启用。
> 不要生成本章提到的任何 yml 文件。

### 13.1 ci.yml（暂缓）

- push 到 main 和 PR 时触发
- `pnpm install --frozen-lockfile` → `pnpm build:lib` → 校验 `dist/` 产物结构
- 不发布，只做构建验证

### 13.2 release.yml（暂缓）

- 触发：push tag 匹配 `v*`
- `permissions` 必须含 `id-token: write`（OIDC 必需）+ `contents: write`
- 步骤：checkout → setup-node（node 22，registry-url 指向 npmjs）→ pnpm install → build → `npm publish --provenance --access public`
- 发布后用 `softprops/action-gh-release@v2` 创建 Release，`generate_release_notes: true`
- 走 OIDC 可信发布，**绝对不要设置 `NODE_AUTH_TOKEN`，也不要引用 `secrets.NPM_TOKEN`**，设置了反而会导致走错鉴权路径

### 13.3 当前阶段的手动发布流程（替代上面两节）

```bash
# 一次性
npm login
npm whoami

# 每次发版
pnpm build:lib
pnpm pack --dry-run        # 先确认文件清单，不能省
pnpm version patch         # 版本号必须递增，重复版本报 409
npm publish --access public
```

---

## 十四、执行顺序（分阶段，每阶段跑通再往下）

| 阶段 | 内容 | 验收标准 |
|---|---|---|
| 1 | 初始化项目 + tsconfig + 目录结构 | `pnpm install` 成功 |
| 2 | 工具函数 + 类型 + JSDoc | 单元测试通过 |
| 3 | **vite.config.ts 打包配置** | **link 到测试项目，三种导入方式都能跑通且有类型提示** |
| 4 | 3 个示例组件 + 样式 | 样式正常，无丢失 |
| 5 | 文档站 | demo 可交互，主题切换生效 |
| 6 | 手动发布 npm 包 | 在干净项目里 install 后能正常用 |

**阶段 3 完成后必须立刻验证**：

```bash
pnpm link --global   # 组件库目录
pnpm link dzs-ui     # 测试项目
```

测试这三种导入：

```ts
import DzsUI from 'dzs-ui'                        // 整体
import { DzsButton } from 'dzs-ui/dzs-button'  // 按需组件
import { debounce } from 'dzs-ui/tools/debounce'      // 按需工具
import * as dzsTools from 'dzs-ui/tools'                 // 整体工具
```

---

## 十五、最终验证清单

- [ ] `pnpm build:lib` 后 `dist/style.css` 存在且含所有组件样式
- [ ] `dist/style.scss` 存在，`dist/styles/var.scss` 存在，所有变量都带 `!default`
- [ ] `dist/tools/debounce.mjs` 和 `.d.ts` 成对存在
- [ ] `grep -r "element-plus" dist/` 无 element-plus 源码
- [ ] 测试项目装 sass，`@forward with` 覆盖 `$dzs-color-primary`，按钮颜色真的变了
- [ ] 另一测试项目不装 sass，`import style.css` + 覆盖 CSS 变量，也能变色
- [ ] 模板里写 `<dzs-button>` 有类型提示，不需要手动 import
- [ ] `pnpm pack --dry-run` 文件清单合理，`dist/styles/` 被包含
- [ ] 封装的组件与原生 el- 组件混用时主题一致
- [ ] 未生成任何 GitHub Actions yml 文件（第十三章暂缓）
- [ ] npm run dev 让我能自己进行组件的调试 具体页面布局你可以自行发挥

---

## 十六、约束

- 全程 TypeScript，不允许 `any`（除必要的泛型约束）
- 全程使用 pnpm，文档、README、脚本里不要出现 npm / yarn 命令（第十三章的 `npm login` / `npm publish` 除外，那是 npm 官方 CLI 的必需操作）
- 不要生成 `.js` 源文件，编译产物只输出到 `dist/`
- 组件标签统一 `dzs-` 短横线形式，注册名统一 `Dzs` 前缀，不要出现 `zs-` / `Zs` 等其它写法
- 不要写 README 之外的额外文档
- 不要生成第十三章的 CI/CD 文件
- 遇到不确定的实现，在代码里写 `// TODO: 需确认` 注释，不要自行猜测
