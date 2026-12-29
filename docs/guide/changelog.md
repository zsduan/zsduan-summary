# 更新日志

## 0.1.7

### 修复

- 修复表单编辑、切换记录、切换规则、取消和重置后的废弃校验，避免旧请求继续触发提交或搜索。
- 修复请求、组件、工具和指令子入口的导出兼容性，默认导出与具名导出在构建产物和类型声明中保持一致。
- 修复二维码初始化、重绘和公开下载状态，等待 Logo 或生成失败时清空旧码，恢复后下载内容与新二维码一致。
- 修复防抖与节流的内联状态和事件监听生命周期，切换或替换配置后只响应当前事件。
- 修复日期日序计算、空白工作表导出、隐藏列选择状态、Excel 默认再导出、上传通知过滤，以及文档站指令注册和输入框事件绑定。
- 修复日历对 `Date`、时间戳 0、纯日期、闰月、除夕、数据边界及非法入参的处理，并保留时间字符串中的时区和毫秒。
- 修复日历二维码显式时区偏移的 UTC 换算，并补齐操作栏六种动作事件声明。

## 0.1.6

### 新增

- 表单新增 `password` 控件，支持 `copyable`、`clipboardStorage`、`clipboardTtl`、`copyToSystemClipboard` 配置和 `clearClipboard` 方法。
- 上传组件新增 `select` 事件和 `multiple` 配置，手动上传选择文件时触发 `select`，仅上传成功时触发 `upload-success`；自定义上传同样遵循 `auto-upload`。
- 表单中的编辑器、Markdown、图片上传和文件上传控件支持按需加载，表格新增 `lightweight` 轻量模式。
- Excel 读取支持 `formats` 和 `worker` 配置，文件切片摘要支持 `worker`，并补充对应的类型导出。

### 修复

- 修复安全 WebSocket 地址转换、请求解析与重试、HEAD/204/205 响应处理和业务回调异常分类。
- 修复 GitHub Pages 首页路由、TinyMCE 插件注册、表格分页、多级列显隐、批量选择和自定义禁选规则。
- 修复多选文件索引重复、自动上传校验重复提示，以及直接复制组件库时缺失 SignalR 类型的问题。

### 优化

- 表单复制默认只存于内存，密码控件默认排除；可按需启用本地存储、系统剪贴板和副本有效期。
- 表单编辑复用未修改的数据分支，同一字段有多套配置时优先遵守禁止复制设置；粘贴确认期间副本失效会取消操作。
- 请求工具支持 SSR/Node.js 的 `baseURL`，重试等待可被 `signal` 立即取消；Excel 和文件摘要在大文件场景下可使用 Worker 并回退到主线程。
- 文档导航改为从组件清单生成，文档构建增加两套站点的资源哈希、部署前缀和页面链接校验。

### 移除

- 移除 Playground，组件示例统一通过 `pnpm dev:doc` 运行。

## 0.1.5

### 新增

- 二维码支持 `option.vcard` 名片、`option.tel` 电话、`option.email` 邮件和 `option.sms` 短信配置，内部自动生成协议内容；邮件和短信支持字符串简写与对象配置。

### 优化

- 二维码表单演示直接使用快捷配置，下方代码随表单变化并保留语法高亮；地图和日历继续通过 `value` 传入。
- 补齐工具函数返回值表格，包含中文含义、数据类型和必要示例；时间差、日期信息及日历等对象的字段逐项说明。
- 富文本编辑区的焦点边框改为 1px 中性灰，浅色和暗色模式均降低对比度，去除醒目的蓝色或白色粗边框。

### 移除

- 二维码移除旧配置别名 `level`、`showBoder`、`wifi.ssid` 和 `wifi.type`，统一使用 `errorCorrectionLevel`、`showBorder`、`wifi.name` 和 `wifi.encryption`。
- 全部组件移除旧模型与重复事件，内容统一使用默认 `v-model`；弹窗与滑动验证使用布尔值 `v-model`，车牌键盘另用 `v-model:visible` 控制显隐。
- 表单按钮文案统一使用 `buttonText`，事件使用 `submit/search/reset/cancel`；表格统一使用 `change` 事件、`detail/delete` 操作名与 `operationOption.width`，移除旧类型别名和原生实例的 `.value` 代理访问。
- 上传组件统一使用 `action` 和 `uploadFun(file, success, error)`，移除上传地址、模型、自定义上传开关及数字删除回调的旧适配；图片尺寸使用 `imgWidth/imgHeight`。
- 编辑器移除旧模型、引号转义、旧工具栏名称转换与重复保存事件；Markdown 流式结束标记统一为 `end`，目录使用 `navigation`。
- 下拉刷新移除旧高度、距离、插槽和完成方法别名；统一使用 `refreshHeaderHeight/reachBottomDistance`、`refresh-header/load-more`、`finishRefresh/finishLoadMore`。
- 工具函数移除 `setHtml`、`fileSliceAndMerge`、`signalRcoont` 和 Excel 重复方法名，统一使用 `formatHtmlImages`、`fileSliceMerge`、`connectSignalR` 和 `readExcel`；深拷贝仅保留 `tools/deep-clone` 路径，主题使用 `setTheme`。
- 请求工具移除宿主会话令牌的空兼容入口和配置；加解密移除内置旧密钥，必须显式传入 `key`。指令移除旧 `type` 事件别名和无效 `debug` 配置。

## 0.1.4

### 新增

- 富文本编辑器新增 `dark` 属性，支持本地暗色皮肤与动态切换。
- Markdown 组件新增 `dark` 属性，补齐编辑与预览暗色配色；内部导航目录默认关闭，可通过 `navigation` 配置初始状态。
- 中英文 README，可互相切换；补充 npm、yarn、pnpm 安装命令。
- 文档导航增加 npm 包、组件开源地址和“关于我”链接。
- 增加国内镜像安装说明、本地开发、构建部署和更新日志菜单。
- 文档站各页面加入返回顶部按钮，滚动超过 100px 显示；页脚补充备案信息。

### 修复

- 修复文档页面切换时 CSS 分包未加载导致示例样式丢失的问题；二维码演示统一使用 `dzs-form`、`dzs-button` 和图片上传组件。
- 修复加解密工具 CommonJS 导入在文档静态渲染环境下读取失败的问题。
- 图片处理、图片剪贴板、Excel 演示资源跟随部署 base，修复 GitHub Pages 子路径加载失败。
- 修复通知栏演示未绑定组件 ref，重新打开与关闭按钮现在可以操作通知。
- 英文文档适配提示仅在首页展示。

### 优化

- 演示改为各文档页面独立导入，取消主题全局注册所有演示与完整组件库。
- 演示字体等资源独立输出，减少内联资源对共享脚本的影响。
- 统一组件 API 表格，属性、事件、插槽和实例方法分别列项，补充类型、默认值、可选值和返回结果。
- 安装页聚焦项目接入，主题配置、本地开发和部署说明分别维护。
- 优化安装选项卡和提示框的暗色配色，当前目录项加大加粗。
- 富文本暗色背景统一为 `#1f2329`，浅色外边框改为淡灰细线，并隔离明暗皮肤样式。

### 移除

- 移除 Office 文件预览组件及对应文档；独立 Excel 读取与导出工具保留。

## 0.1.2 及更早版本

历史发布版本以 [npm 版本列表](https://www.npmjs.com/package/dzs-ui?activeTab=versions) 为准。早期版本未维护逐项更新记录，升级时请对照当前组件 API。
