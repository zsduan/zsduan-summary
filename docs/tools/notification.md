<script setup lang="ts">
import NotificationToolDemo from '../demos/notification-tool-demo.vue'
</script>

# sendNotification 页面通知

页面通知使用 Element Plus 样式，支持普通、成功、警告和错误四种类型；同时可以调整通知位置和显示时长。下方四组示例都可以实际点击发送。

## 多种通知用法

<DemoBlock>
<NotificationToolDemo />
<template #source>

```ts
import { sendNotification } from 'dzs-ui/tools/notification'

// 基础通知
sendNotification({ title: 'zs.duan 的个人总结', system: false })

// 带详情信息
sendNotification({ title: 'zs.duan 的个人总结', msg: '欢迎来到我的个人总结', system: false })

// 设置延时和位置
sendNotification({ title: 'zs.duan 的个人总结', duration: 3000, position: 'top-right', system: false })

// 带提示音；audioUrl 填可访问的音频地址
sendNotification({ title: 'zs.duan 的个人总结', audioUrl: '/static/media/notice.mp3', system: false })
```

</template>
</DemoBlock>

## 参数

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| title | 通知标题 | 必填 |
| msg | 通知正文 | 空字符串 |
| type | Element Plus 通知类型 | `info`、`success`、`warning`、`error` |
| duration | 自动关闭时间，单位毫秒；设为 0 时不自动关闭 | `10000` |
| position | 通知出现位置 | `top-right`、`top-left`、`bottom-right`、`bottom-left` |
| audioUrl | 提示音 URL | 不播放 |
| system | 是否同时尝试浏览器系统通知 | `true` / `false` |
| success | 通知显示后的回调 | — |
| fail | 系统通知不可用或失败时的回调 | — |

## 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| Promise 结果 | `Promise<boolean>` | 页面内通知创建成功 resolve 为 true；创建失败 resolve 为 false |
| success.code | `number` | 200 表示页面内及系统通知成功；100 表示页面内通知成功 |
| success.msg | `string` | 通知状态说明 |
| fail.code | `number` | 通知失败代码 |
| fail.msg | `string` | 失败原因 |

系统通知需要 HTTPS 或 localhost，并且需要浏览器授权。即使系统通知未授权，页面内通知仍会显示。

## 导入

```ts
import { sendNotification } from 'dzs-ui/tools/notification'
```
