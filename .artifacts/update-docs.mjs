import fs from 'node:fs'
import path from 'node:path'

function markdownFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.name.startsWith('.') ? [] : entry.isDirectory() ? markdownFiles(path.join(dir, entry.name)) : entry.name.endsWith('.md') ? [path.join(dir, entry.name)] : [])
}
// Code fences are examples, never the page's executable script.
for (const file of markdownFiles('docs')) {
  let text = fs.readFileSync(file, 'utf8')
  const imports = [...text.matchAll(/^import (\w+) from ['"]([^'"]*demos\/[^'"]+)['"]\r?$/gm)].map(match => match[0])
  if (!imports.length) continue
  text = text.replace(/^import \w+ from ['"][^'"]*demos\/[^'"]+['"]\r?\n/gm, '')
  text = text.replace(/^<script setup[^>]*>\s*<\/script>\s*/m, '')
  const outsideFences = text.replace(/```[\s\S]*?```/g, '')
  if (outsideFences.includes('<script setup')) {
    text = text.replace(/(<script setup[^>]*>\r?\n)/, '$1' + [...new Set(imports)].join('\n') + '\n')
  } else {
    text = `<script setup lang="ts">\n${[...new Set(imports)].join('\n')}\n</script>\n\n${text}`
  }
  fs.writeFileSync(file, text)
}

const installFile = 'docs/guide/installation.md'
let install = fs.readFileSync(installFile, 'utf8')
const copy = install.slice(install.indexOf('## 本地整体复制验证'), install.indexOf('## 整体引入'))
const styles = install.slice(install.indexOf('## 样式方式一'), install.indexOf('## TypeScript'))
install = install.replace(copy, '').replace(styles, '## 主题样式\n\n整体引入使用 `dzs-ui/dist/style.css`；按需引入使用组件对应的 `theme-chalk/*.css`。自定义 CSS 变量、SCSS 编译与运行时换色见[主题与色彩](./theme)。\n\n')
install = install.slice(0, install.indexOf('## 本地运行与部署'))
install = install.replace('<PackageInfo />', '<PackageInfo :show-language-note="false" />')
install = install.replace(/组件库仓库自身的构建[^\n]+\r?\n/, '')
install = install.replace(/包发布前[^\n]+\r?\n/, '')
install += '\n仓库调试和本地复制见[本地开发](./development)，文档上线见[构建与部署](./deployment)。\n'
fs.writeFileSync(installFile, install)
const themeFile = 'docs/guide/theme.md'
let theme = fs.readFileSync(themeFile, 'utf8').replace('CSS 与 SCSS 引入的完整步骤见[安装与引入](./installation)。', styles)
theme = theme.replace('pnpm add -D sass', 'pnpm add -D sass\n# 或 npm install -D sass\n# 或 yarn add -D sass')
fs.writeFileSync(themeFile, theme)
fs.writeFileSync('docs/guide/development.md', `# 本地开发\n\n适用于参与组件库开发、调试尚未发布的修改。业务项目直接使用 npm 包即可，见[安装与引入](./installation)。\n\n## 启动仓库\n\n需要 Node.js 20.19+，使用仓库声明的 pnpm 版本。\n\n\`\`\`sh\ngit clone https://github.com/zsduan/zsduan-summary.git\ncd zsduan-summary\npnpm install\npnpm dev       # playground，http://127.0.0.1:5173\npnpm dev:doc   # 文档站，http://127.0.0.1:5174\n\`\`\`\n\n开发环境直接引用 src 源码，修改组件后，相关文档示例会同步更新。\n\n${copy.replace(/```text[\s\S]*?```/, '构建后的可复制包目录为 `dist/YYYYMMDD/dzs-ui/`，其中包含 package.json、两份 README、LICENSE 和 dist 产物。')}\n## 生成本地安装包\n\n\`\`\`sh\npnpm build:lib\npnpm pack:check\n\`\`\`\n\n将生成的 \`.artifacts/dzs-ui-版本号.tgz\` 安装到业务项目：\n\n\`\`\`sh\npnpm add ./dzs-ui-版本号.tgz\n# 或 npm install ./dzs-ui-版本号.tgz\n# 或 yarn add ./dzs-ui-版本号.tgz\n\`\`\`\n\n后续升级以重新安装 tgz 为宜，包管理器安装依赖时可能覆盖手动复制的 node_modules 文件。\n`)
fs.writeFileSync('docs/guide/deployment.md', `# 构建与部署\n\n## 构建命令\n\n\`\`\`sh\npnpm build:lib  # 组件库\npnpm build:doc  # 根域名与 GitHub Pages 两套文档\n# 可选：pnpm build:play\n\`\`\`\n\n产物按构建当天日期归档：\n\n\`\`\`text\ndist/YYYYMMDD/\n  dzs-ui/       # npm 发布包，含 dist、package.json、README 和 LICENSE\n  docs/         # 根域名文档，base /，普通页面路由\n  docs-github/  # GitHub Pages，base /zsduan-summary/，hash 路由\n  playground/   # 仅运行 build:play 时生成\n\`\`\`\n\n## 根域名与 Nginx\n\n上传 \`docs/\` 中的全部内容到网站根目录，例如 \`/var/www/dzs-ui/docs\`。资源与页面分开加载，本地预览也需要 HTTP 服务。\n\n\`\`\`nginx\nserver {\n    listen 80;\n    server_name zongjie.anran233.com;\n    root /var/www/dzs-ui/docs;\n    index index.html;\n\n    location / {\n        try_files $uri $uri/ $uri.html =404;\n    }\n}\n\`\`\`\n\nHTTPS 可沿用服务器已有的证书配置。每个文档页面都有对应 HTML，无需全部回退到首页。\n\n## GitHub Pages\n\n将 \`docs-github/\` 的全部内容部署至 \`https://zsduan.github.io/zsduan-summary/\`，包含隐藏文件 \`.nojekyll\`、assets、demo 等资源目录。不要只上传 index.html，也不要将 docs 根域名版与 GitHub 版混用。\n\nGitHub 版使用 hash 路由访问文档；静态演示图片、Excel 文件与脚本仍按 \`/zsduan-summary/\` 子路径加载。\n\n## 本地预览\n\n\`\`\`sh\npnpm preview:doc\n\`\`\`\n\n也可将相应目录作为静态 HTTP 服务根目录。当前分包产物需要通过 HTTP/HTTPS 访问，不支持双击 HTML。\n`)
fs.writeFileSync('docs/guide/changelog.md', `# 更新日志\n\n## 0.1.3（待发布）\n\n### 新增\n\n- 中英文 README，可互相切换；补充 npm、yarn、pnpm 安装命令。\n- 文档导航增加 npm 包、组件开源地址和“关于我”链接。\n- 增加国内镜像安装说明、本地开发、构建部署和更新日志菜单。\n\n### 修复\n\n- 图片处理、图片剪贴板、Excel 演示资源跟随部署 base，修复 GitHub Pages 子路径加载失败。\n- 修复通知栏演示未绑定组件 ref，重新打开与关闭按钮现在可以操作通知。\n- 安装页仅保留一次英文文档适配提示。\n\n### 优化\n\n- 演示改为各文档页面独立导入，取消主题全局注册所有演示与完整组件库。\n- 演示字体等资源独立输出，减少内联资源对共享脚本的影响。\n- 统一组件 API 表格，属性、事件、插槽和实例方法分别列项，补充类型、默认值、可选值和返回结果。\n- 安装页聚焦项目接入，主题配置、本地开发和部署说明分别维护。\n\n### 移除\n\n- 移除 Office 文件预览组件及对应文档；独立 Excel 读取与导出工具保留。\n\n## 0.1.2 及更早版本\n\n历史发布版本以 [npm 版本列表](https://www.npmjs.com/package/dzs-ui?activeTab=versions) 为准。早期版本未维护逐项更新记录，升级时请对照当前组件 API。\n`)

for (const [file, edits] of [
  ['docs/tools/copy.md', [["import copy from 'dzs-ui/tools/copy'", "import copy from 'dzs-ui/tools/copy'\nimport { withBase } from 'vitepress'"], ["text: '/demo/tool-image.svg'", "text: withBase('/demo/tool-image.svg')"]]],
  ['docs/tools/excel.md', [["const byUrl = await readeExcel({ file: '/demo/excel-sample.xlsx' })", "// 文档站资源跟随部署子路径；业务项目可替换为自己的文件 URL。\nconst byUrl = await readeExcel({ file: withBase('/demo/excel-sample.xlsx') })"], ["import { readeExcel", "import { readeExcel"]]],
  ['docs/tools/format-html-images.md', [["const originalHtml = '<img src=\"/demo/tool-image.svg\" width=\"1300\" alt=\"示例图\">'", "const imageUrl = withBase('/demo/tool-image.svg')\nconst originalHtml = `<img src=\"${imageUrl}\" width=\"1300\" alt=\"示例图\">`"], ['// <img src="/demo/tool-image.svg"', '// <img src="部署子路径/demo/tool-image.svg"']]],
]) {
  let text = fs.readFileSync(file, 'utf8')
  for (const [from, to] of edits) text = text.replace(from, to)
  if (file !== 'docs/tools/copy.md') text = text.replace('```ts\n', "```ts\nimport { withBase } from 'vitepress'\n")
  fs.writeFileSync(file, text)
}
let config = fs.readFileSync('docs/.vitepress/config.ts', 'utf8')
config = config.replace("{ text: '主题与色彩', link: '/guide/theme' }]", "{ text: '主题与色彩', link: '/guide/theme' }, { text: '本地开发', link: '/guide/development' }, { text: '构建与部署', link: '/guide/deployment' }, { text: '更新日志', link: '/guide/changelog' }]")
config = config.replace("{ text: 'npm', link:", "{ text: '更新日志', link: '/guide/changelog' },\n      { text: 'npm', link:")
fs.writeFileSync('docs/.vitepress/config.ts', config)
let playground = fs.readFileSync('vite.playground.config.ts', 'utf8').replace("root: 'playground',", "root: 'playground',\n  publicDir: '../docs/public',")
fs.writeFileSync('vite.playground.config.ts', playground)
console.log('已修正文档页导入，拆分指南并更新资源示例')
