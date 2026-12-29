<script setup lang="ts">
import QrCodeDemo from '../demos/qr-code-demo.vue'
import LiveCode from '../demos/live-code.vue'
import { ref } from 'vue'
const source = ref('正在加载当前示例配置…')
</script>

# QrCode 二维码

基于 `qrcode` 在浏览器 Canvas 中生成二维码，支持颜色、尺寸、底部文字、Logo 和下载。WiFi、名片、电话、邮件和短信可直接传对应配置，由组件生成协议内容；文档示例提供表单，可实时切换内容与样式。

## 基础引入

```ts
import { DzsQrCode } from 'dzs-ui/dzs-qr-code'
import 'dzs-ui/theme-chalk/dzs-qr-code.css'
```

## 表单与实时预览

使用 `dzs-form` 编辑内容和外观配置，快捷操作使用 `dzs-button`，本地图标使用 `dzs-upload-img`；表单变化会立即更新二维码和下方可复制代码。尺寸与边距、前景色与背景色各占同一行。

<DemoBlock default-open>
<ClientOnly><QrCodeDemo @update:source="source = $event" /></ClientOnly>
<template #source>

<LiveCode :source="source" />

</template>
</DemoBlock>

快捷内容支持自定义文本、WiFi、vCard 名片、邮件、电话、短信、地图位置和日历事件。名片传 `vcard` 对象，电话传 `tel` 字符串，邮件传 `email`，短信传 `sms`，无需手工拼接协议前缀。WiFi 名称和密码中的分号、逗号、冒号、引号和反斜杠会转义，`encryption: 'nopass'` 表示开放网络。

## 快捷配置写法

每次选择一种内容配置，直接作为 `option` 传给组件。邮件和短信既支持字符串简写，也支持包含主题、正文的对象写法。

```ts
import type { DzsQrCodeOptions } from 'dzs-ui/dzs-qr-code'

// 名片：组件内部生成 vCard 内容
const contact: DzsQrCodeOptions = {
  vcard: { name: '张三', phone: '13800000000', email: 'user@example.com', organization: 'dzs-ui' },
}

// 电话：不用自己添加 tel: 前缀
const phone: DzsQrCodeOptions = { tel: '13800000000' }

// 邮件：简写只传收件人，也可配置主题和正文
const email: DzsQrCodeOptions = { email: 'user@example.com' }
const emailWithBody: DzsQrCodeOptions = {
  email: { email: 'user@example.com', subject: '你好', body: '邮件正文' },
}

// 短信：简写只传电话号码，也可配置正文
const sms: DzsQrCodeOptions = { sms: '13800000000' }
const smsWithBody: DzsQrCodeOptions = { sms: { phone: '13800000000', body: '你好' } }

// 地图、日历或其他自定义协议仍直接使用 value
const map: DzsQrCodeOptions = { value: 'geo:31.2304,121.4737' }
const calendar: DzsQrCodeOptions = {
  value: 'BEGIN:VEVENT\r\nSUMMARY:会议\r\nDTSTART:20261225T100000Z\r\nDTEND:20261225T110000Z\r\nEND:VEVENT',
}
```

如果同时设置多个快捷字段，优先级为 `wifi > vcard > tel > email > sms > value`。切换类型时移除上一次的快捷字段；普通文本、地图和日历使用 `value`。

二维码中心图标支持在线图片地址，也支持在示例表单中选择本地图片；本地文件通过 `URL.createObjectURL(file)` 转成 `blob:` 地址传入 `option.logo`，替换或离开页面时会释放该地址。

地图使用 `geo:` 坐标内容，日历使用标准 `VEVENT` 事件内容；这两种格式只有部分手机和扫码应用支持。`BEGIN:MEBKM` 是移动书签格式，不是日历事件，因此日历示例不会用它。

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option | 二维码配置，字段见下表 | `DzsQrCodeOptions` | `{}` | — |

`undefined` 表示未显式设置，未传配置时使用组件默认值。配置对象默认值为每个实例独立创建。相关类型可从组件入口按需导入。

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
| `download` | 下载当前二维码，绘制中或绘制失败时无操作 | `filename?: string` | `void` |

## option 配置

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option.value | 普通文本或完整协议内容；未设置快捷字段时使用，地图和日历也通过此字段传入 | `string` | `'dzs-qr-code'` | — |
| option.size | 二维码边长，80–1200 px | `number` | `200` | — |
| option.errorCorrectionLevel | 容错等级 | `DzsQrCodeCorrection` | `'M'` | `'L' \| 'M' \| 'Q' \| 'H'` |
| option.bgColor | 背景色 | `string` | `'#ffffff'` | — |
| option.fgColor | 前景色 | `string` | `'#000000'` | — |
| option.margin | 二维码边距 | `number` | `0` | — |
| option.scale | 绘制缩放倍数 | `number` | `4` | — |
| option.version | 二维码版本；-1 为自动 | `number` | `-1` | — |
| option.wifi | WiFi 配置，存在时优先于 value | `DzsQrCodeWifiOptions` | `undefined` | — |
| option.vcard | 名片信息，自动生成 vCard 内容 | `DzsQrCodeVCardOptions` | `undefined` | — |
| option.tel | 电话号码，自动添加 `tel:` 前缀 | `string` | `undefined` | — |
| option.email | 邮件收件人字符串或含主题、正文的配置，自动生成 `mailto:` 内容 | `string \| DzsQrCodeEmailOptions` | `undefined` | — |
| option.sms | 电话号码字符串或含短信正文的配置，自动生成 `sms:` 内容 | `string \| DzsQrCodeSmsOptions` | `undefined` | — |
| option.logo | 中心图片 URL，支持在线地址与 blob URL | `string` | `undefined` | — |
| option.logoWidth | Logo 宽度 px | `number` | `40` | — |
| option.logoHeight | Logo 高度 px | `number` | `40` | — |
| option.text | 二维码下方文字 | `string` | `''` | — |
| option.font | 文字字体 | `string` | `'bold 16px Arial'` | — |
| option.fontColor | 文字颜色 | `string` | `'#000000'` | — |
| option.textHeight | 文字区域高度 px | `number` | `30` | — |
| option.lineWidth | 边框宽度 | `number` | `2` | — |
| option.lineColor | 边框颜色 | `string` | `'#000000'` | — |
| option.showBorder | 显示边框 | `boolean` | `true` | `true`、`false` |

### WiFi 配置

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option.wifi.name | 网络名称 | `string` | `''` | — |
| option.wifi.password | 网络密码 | `string` | `''` | — |
| option.wifi.encryption | 加密方式 | `'WPA' \| 'WEP' \| 'nopass' \| string` | `'WPA'` | `WPA`、`WEP`、`nopass`；其他字符串按原值编码 |
| option.wifi.hidden | 隐藏网络 | `boolean` | `false` | — |

### 名片 vcard 配置

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option.vcard.name | 姓名 | `string` | 必填 | — |
| option.vcard.phone | 手机号或联系电话 | `string` | 不设置 | — |
| option.vcard.email | 邮箱地址 | `string` | 不设置 | — |
| option.vcard.organization | 公司或组织名称 | `string` | 不设置 | — |
| option.vcard.url | 网站地址 | `string` | 不设置 | — |

### 邮件 email 对象配置

只需收件人时可直接传 `email: 'user@example.com'`；需要主题或正文时传下方对象。

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option.email.email | 收件人邮箱，不包含 `mailto:` 前缀 | `string` | 必填 | — |
| option.email.subject | 邮件主题，内部自动编码 | `string` | `''` | — |
| option.email.body | 邮件正文，内部自动编码 | `string` | `''` | — |

### 短信 sms 对象配置

只需电话号码时可直接传 `sms: '13800000000'`；需要短信正文时传下方对象。

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| option.sms.phone | 接收短信的电话号码，不包含 `sms:` 前缀 | `string` | 必填 | — |
| option.sms.body | 短信正文，内部自动编码 | `string` | `''` | — |

远程 Logo 需允许跨域读取。已有快捷内容函数仍可单独导入：`createWifiPayload`、`createVCardPayload`、`createEmailPayload`、`createSmsPayload`、`createGeoPayload`、`createCalendarPayload`；组件快捷配置无需调用这些函数。地图和日历仅部分手机支持。

