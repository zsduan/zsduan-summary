// 声明组件的目录、文档标题和总览分类。运行 pnpm generate 同步库入口、类型、样式和子路径。
export const components = [
  { slug: 'dzs-button', api: 'Button', title: '按钮', category: '基础' },
  { slug: 'dzs-markdown', api: 'Markdown', title: '编辑器', category: '编辑器' },
  { slug: 'dzs-editor', api: 'Editor', title: '富文本', category: '编辑器' },
  { slug: 'dzs-upload-img', api: 'UploadImg', title: '图片上传', category: '表单' },
  { slug: 'dzs-upload-file', api: 'UploadFile', title: '文件上传', category: '表单' },
  { slug: 'dzs-header-button', api: 'HeaderButton', title: '顶部操作栏', category: '基础' },
  { slug: 'dzs-dialog', api: 'Dialog', title: '弹窗', category: '反馈' },
  { slug: 'dzs-form', api: 'Form', title: '动态表单', category: '表单' },
  { slug: 'dzs-table', api: 'Table', title: '表格', category: '数据展示' },
  { slug: 'dzs-article-item', api: 'ArticleItem', title: '文章卡片', category: '数据展示' },
  { slug: 'dzs-backtop', api: 'Backtop', title: '返回顶部', category: '基础' },
  { slug: 'dzs-identifying-code-canvans', api: 'IdentifyingCode', title: '图形验证码', category: '表单' },
  { slug: 'dzs-ip-input', api: 'IpInput', title: 'IP 地址输入', category: '表单' },
  { slug: 'dzs-verification-code-input', api: 'VerificationCodeInput', title: '验证码输入框', category: '表单' },
  { slug: 'dzs-notice-bar', api: 'NoticeBar', title: '通知栏', category: '反馈' },
  { slug: 'dzs-pull-to-refresh', api: 'PullToRefresh', title: '下拉刷新', category: '反馈' },
  { slug: 'dzs-license-plate-keyboard', api: 'LicensePlateKeyboard', title: '车牌键盘', category: '表单' },
  { slug: 'dzs-qr-code', api: 'QrCode', title: '二维码', category: '数据展示' },
  { slug: 'dzs-slide-verification', api: 'SlideVerification', title: '滑动验证', category: '反馈' },
  { slug: 'dzs-multimodal-input', api: 'MultimodalInput', title: '多模态输入框', category: '表单' },
  { slug: 'dzs-progress', api: 'Progress', title: '进度条', category: '反馈' },
].map((component) => ({
  ...component,
  text: `${component.api} ${component.title}`,
  name: component.slug
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(''),
  link: '/components/' + component.slug,
}))
