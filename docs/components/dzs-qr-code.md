<script setup lang="ts">
import QrCodeDemo from '../demos/qr-code-demo.vue'
</script>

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

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option | 二维码配置，字段见下表 | `DzsQrCodeOptions` | `{}` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| qrCode | 触发 qrCode 时通知 | `dataUrl: string` | `void` |
| error | 发生错误 | `error: Error` | `void` |
| ready | 初始化或绘制完成 | `content: string` | `void` |
| logo-error | 触发 logo-error 时通知 | `url: string` | `void` |

## Slots

无公开插槽。

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `drawQrCode` | 重绘并返回图片 data URL | 无 | `Promise<string>` |
| `getContent` | 获取当前内容 | 无 | `string` |
| `download` | 下载当前二维码 | `filename?: string` | `void` |

## option 配置

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option.value | 编码内容 | `string` | `'dzs-qr-code'` | — |
| option.size | 二维码边长，80–1200 px | `number` | `200` | — |
| option.level | 兼容容错等级；显式 errorCorrectionLevel 优先 | `DzsQrCodeCorrection` | `'L'` | `'L' \| 'M' \| 'Q' \| 'H'` |
| option.errorCorrectionLevel | 容错等级 | `DzsQrCodeCorrection` | `'M'` | `'L' \| 'M' \| 'Q' \| 'H'` |
| option.bgColor | 背景色 | `string` | `'#ffffff'` | — |
| option.fgColor | 前景色 | `string` | `'#000000'` | — |
| option.margin | 二维码边距 | `number` | `0` | — |
| option.scale | 绘制缩放倍数 | `number` | `4` | — |
| option.version | 二维码版本；-1 为自动 | `number` | `-1` | — |
| option.wifi | WiFi 配置，存在时优先于 value | `DzsQrCodeWifiOptions` | `undefined` | — |
| option.logo | 中心图片 URL，支持在线地址与 blob URL | `string` | `undefined` | — |
| option.logoWidth | Logo 宽度 px | `number` | `40` | — |
| option.logoHeight | Logo 高度 px | `number` | `40` | — |
| option.text | 二维码下方文字 | `string` | `''` | — |
| option.font | 文字字体 | `string` | `'bold 16px Arial'` | — |
| option.fontColor | 文字颜色 | `string` | `'#000000'` | — |
| option.textHeight | 文字区域高度 px | `number` | `30` | — |
| option.lineWidth | 边框宽度 | `number` | `2` | — |
| option.lineColor | 边框颜色 | `string` | `'#000000'` | — |
| option.showBoder | 兼容旧版边框拼写 | `boolean` | `true` | — |
| option.showBorder | 显示边框；优先于 showBoder | `boolean` | `true` | — |

### WiFi 配置

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option.wifi.name | 网络名称，优先于 ssid | `string` | `''` | — |
| option.wifi.ssid | 网络名称别名 | `string` | `''` | — |
| option.wifi.password | 网络密码 | `string` | `''` | — |
| option.wifi.encryption | 加密方式；优先于 type | `'WPA' \| 'WEP' \| 'nopass' \| string` | `'WPA'` | `'WPA' \| 'WEP' \| 'nopass'；其他字符串按原值编码` |
| option.wifi.type | 加密方式别名 | `'WPA' \| 'WEP' \| 'nopass' \| string` | `'WPA'` | `'WPA' \| 'WEP' \| 'nopass'；其他字符串按原值编码` |
| option.wifi.hidden | 隐藏网络 | `boolean` | `false` | — |

远程 Logo 需允许跨域读取。快捷内容函数可单独导入：`createWifiPayload`、`createVCardPayload`、`createEmailPayload`、`createSmsPayload`、`createGeoPayload`、`createCalendarPayload`。地图和日历仅部分手机支持。

