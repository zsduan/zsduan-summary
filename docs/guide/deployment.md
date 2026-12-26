# 构建与部署

## 构建命令

```sh
pnpm build:lib  # 组件库
pnpm build:doc  # 根域名与 GitHub Pages 两套文档
# 可选：pnpm build:play
```

产物按构建当天日期归档：

```text
dist/YYYYMMDD/
  dzs-ui/       # npm 发布包，含 dist、package.json、README 和 LICENSE
  docs/         # 根域名文档，base /，普通页面路由
  docs-github/  # GitHub Pages，base /zsduan-summary/，hash 路由
  playground/   # 仅运行 build:play 时生成
```

## 根域名与 Nginx

上传 `docs/` 中的全部内容到网站根目录，例如 `/var/www/dzs-ui/docs`。资源与页面分开加载，本地预览也需要 HTTP 服务。

```nginx
server {
    listen 80;
    server_name zongjie.anran233.com;
    root /var/www/dzs-ui/docs;
    index index.html;

    location / {
        try_files $uri $uri/ $uri.html =404;
    }
}
```

HTTPS 可沿用服务器已有的证书配置。每个文档页面都有对应 HTML，无需全部回退到首页。

## GitHub Pages

将 `docs-github/` 的全部内容部署至 `https://zsduan.github.io/zsduan-summary/`，包含隐藏文件 `.nojekyll`、assets、demo 等资源目录。不要只上传 index.html，也不要将 docs 根域名版与 GitHub 版混用。

GitHub 版使用 hash 路由访问文档；静态演示图片、Excel 文件与脚本仍按 `/zsduan-summary/` 子路径加载。

## 本地预览

```sh
pnpm preview:doc
```

也可将相应目录作为静态 HTTP 服务根目录。当前分包产物需要通过 HTTP/HTTPS 访问，不支持双击 HTML。
