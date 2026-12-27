// 声明组件的目录和文档标题。运行 pnpm generate 同步库入口、类型、样式和子路径。
export const components = [
  { slug: 'dzs-button', text: 'Button 按钮' },
  { slug: 'dzs-markdown', text: 'Markdown 编辑器' },
  { slug: 'dzs-editor', text: 'Editor 富文本' },
  { slug: 'dzs-upload-img', text: 'UploadImg 图片上传' },
  { slug: 'dzs-upload-file', text: 'UploadFile 文件上传' },
  { slug: 'dzs-header-button', text: 'HeaderButton 顶部操作栏' },
  { slug: 'dzs-dialog', text: 'Dialog 弹窗' },
  { slug: 'dzs-form', text: 'Form 动态表单' },
  { slug: 'dzs-table', text: 'Table 表格' },
  { slug: 'dzs-article-item', text: 'ArticleItem 文章卡片' },
  { slug: 'dzs-backtop', text: 'Backtop 返回顶部' },
  { slug: 'dzs-identifying-code-canvans', text: 'IdentifyingCode 图形验证码' },
  { slug: 'dzs-ip-input', text: 'IpInput IP 地址输入' },
  { slug: 'dzs-notice-bar', text: 'NoticeBar 通知栏' },
  { slug: 'dzs-pull-to-refresh', text: 'PullToRefresh 下拉刷新' },
  { slug: 'dzs-license-plate-keyboard', text: 'LicensePlateKeyboard 车牌键盘' },
  { slug: 'dzs-qr-code', text: 'QrCode 二维码' },
  { slug: 'dzs-slide-verification', text: 'SlideVerification 滑动验证' },
].map(({ slug, text }) => ({
  slug,
  text,
  name: slug
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(''),
  link: '/components/' + slug,
}))
