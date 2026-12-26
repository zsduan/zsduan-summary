# QrCode 二维码

基于 `qrcode` 在浏览器 Canvas 中生成二维码，支持颜色、尺寸、底部文字、Logo 和下载。`option.wifi` 可直接生成 WiFi 连接二维码；文档示例提供表单，可实时切换内容与样式。

## 基础引入

```ts
import { DzsQrCode } from 'dzs-ui/dzs-qr-code'
import 'dzs-ui/theme-chalk/dzs-qr-code.css'
```

## 表单与实时预览

<DemoBlock default-open>
<ClientOnly><QrCodeDemo /></ClientOnly>
<template #source>

```vue
<dzs-qr-code :option="{
  value: 'https://anran233.com',
  size: 220,
  margin: 2,
  fgColor: '#000000',
  bgColor: '#ffffff',
  errorCorrectionLevel: 'H'
}" />
```

</template>
</DemoBlock>

快捷内容支持自定义文本、WiFi、vCard 名片、邮件、电话、短信、地图位置和日历事件。邮件、电话、短信内容分别使用 `mailto:`、`tel:`、`sms:` 前缀；WiFi 使用 `WIFI:` 格式。WiFi 名称和密码中的分号、逗号、冒号、引号和反斜杠会转义，`encryption: 'nopass'` 表示开放网络。

二维码中心图标支持在线图片地址，也支持在示例表单中选择本地图片；本地文件通过 `URL.createObjectURL(file)` 转成 `blob:` 地址传入 `option.logo`，替换或离开页面时会释放该地址。

地图使用 `geo:` 坐标内容，日历使用标准 `VEVENT` 事件内容；这两种格式只有部分手机和扫码应用支持。`BEGIN:MEBKM` 是移动书签格式，不是日历事件，因此日历示例不会用它。

## Props 与事件

| 名称 | 说明 | 默认值 |
| --- | --- | --- |
| option.value | 二维码文本内容 | `dzs-qr-code` |
| option.wifi | WiFi 设置 `{ name, password, encryption, hidden }`；传入后优先编码 WiFi | — |
| option.size | 二维码边长，限制 80–1200 px | 200 |
| option.level / errorCorrectionLevel | 容错等级 L/M/Q/H | M |
| option.fgColor / bgColor | 前景色 / 背景色 | 黑 / 白 |
| option.margin / scale / version | QRCode 编码参数 | 0 / 4 / 自动 |
| option.logo / logoWidth / logoHeight | 中心图片地址（在线 URL 或 blob URL）及尺寸 | — / 40 / 40 |
| option.text / font / fontColor / textHeight | 二维码下方文字配置 | 空 / bold 16px Arial / 黑 / 30 |
| option.showBorder / lineWidth / lineColor | 是否绘制边框及样式 | true / 2 / 黑 |

`qrCode(dataUrl)` 在 Canvas 导出图片后触发，`ready(content)` 在绘制完成后触发，`logo-error(url)` 表示 Logo 无法加载，`error(error)` 表示二维码生成或导出失败。Logo 远程图片需要服务器允许跨域读取。实例方法：`drawQrCode()`、`getContent()`、`download(filename?)`。

快捷内容辅助函数也可单独导入：`createWifiPayload`、`createVCardPayload`、`createEmailPayload`、`createSmsPayload`、`createGeoPayload`、`createCalendarPayload`。
