# 本地开发

适用于参与组件库开发、调试尚未发布的修改。业务项目直接使用 npm 包即可，见[安装与引入](./installation)。

## 启动仓库

需要 Node.js 20.19+，使用仓库声明的 pnpm 版本。

```sh
git clone https://github.com/zsduan/zsduan-summary.git
cd zsduan-summary
pnpm install
pnpm dev:doc   # 文档站，http://127.0.0.1:5174
```

开发环境直接引用 src 源码，修改组件后，相关文档示例会同步更新。

## 新增组件与校验

在 `scripts/components.ts` 登记组件目录、英文名、中文标题和分类，添加组件入口、同名 SCSS 与 Markdown 文档后运行 `pnpm generate`。它会同步导出、全局类型、安装列表、样式和包子路径。文档导航和[功能总览](../components/overview)读取同一份清单，卡片预览图在 `docs/.vitepress/theme/component-preview.vue` 中维护。

工具类和 Vue 指令的文档入口在 `docs/.vitepress/catalog.ts` 登记，图标在 `docs/.vitepress/theme/feature-preview.vue` 中维护。同一页介绍多个工具方法时，可将方法名加入 `keywords`，便于在总览页搜索。

运行 `pnpm check:generated` 检查清单同步情况，`pnpm lint` 检查代码，`pnpm format` 批量格式化源码。提交前运行 `pnpm verify`，覆盖类型、测试、组件库与文档构建、安装包和 Vue 3.3 兼容性。

## 本地整体复制验证

运行 `pnpm build:lib` 后，所有产物按当天日期放在 `dist/YYYYMMDD/`：

构建后的可复制包目录为 `dist/YYYYMMDD/dzs-ui/`，其中包含 package.json、两份 README、LICENSE 和 dist 产物。

将 `dist/YYYYMMDD/dzs-ui/` 整个复制到业务项目的 `node_modules/dzs-ui/`。业务项目先安装 `vue` 和 `element-plus`，复制后重启开发服务。下文的组件、工具和样式导入路径保持不变。


## 生成本地安装包

```sh
pnpm build:lib
pnpm pack:check
```

将生成的 `.artifacts/dzs-ui-版本号.tgz` 安装到业务项目：

```sh
pnpm add ./dzs-ui-版本号.tgz
# 或 npm install ./dzs-ui-版本号.tgz
# 或 yarn add ./dzs-ui-版本号.tgz
```

后续升级以重新安装 tgz 为宜，包管理器安装依赖时可能覆盖手动复制的 node_modules 文件。
