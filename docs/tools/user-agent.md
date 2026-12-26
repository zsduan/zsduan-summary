<script setup lang="ts">
import ToolCatalogDemo from '../demos/tool-catalog-demo.vue'
</script>

# 浏览器与 App 环境识别

这个菜单放置两个相关工具：`getUserAgent` 解析浏览器、系统和设备信息；`phoneAppNavigator` 判断页面是否运行在常见手机 App WebView 中。

## 浏览器 UA 信息

页面加载后自动读取并展示当前 UA 解析结果。

<DemoBlock>
<ToolCatalogDemo name="user-agent" />
<template #source>

```ts
import { getUserAgent } from 'dzs-ui/tools/user-agent'

const info = getUserAgent()
console.log(info)
```

</template>
</DemoBlock>

### 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| userAgent | 要解析的 UA 字符串 | 当前浏览器 UA |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| userAgent | `string` | 原始 UA 字符串 |
| browserName | `string` | 浏览器名称；无法识别时为 Unknown |
| browserVersion | `string` | 浏览器版本；无法识别时为空字符串 |
| osName | `string` | 操作系统名称 |
| deviceName | `string` | 设备类别或设备名称 |
| isMobile | `boolean` | 是否识别为移动设备 |

## 手机 App 环境识别

页面加载后会展示当前浏览器 UA 所对应的 App 环境结果。

<DemoBlock>
<ToolCatalogDemo name="phone-app-navigator" />
<template #source>

```ts
import phoneAppNavigator from 'dzs-ui/tools/phone-app-navigator'

const app = phoneAppNavigator()
console.log(app)
```

</template>
</DemoBlock>

### 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| userAgent | 用于识别的 UA 字符串 | 当前浏览器 UA |

### 返回值

| 返回值 | 数据类型 | 中文含义 |
| --- | --- | --- |
| `wechat` | `string` | 微信 |
| `alipay` | `string` | 支付宝 |
| `taobao` | `string` | 淘宝 |
| `jd` | `string` | 京东 |
| `qq` | `string` | QQ |
| `weibo` | `string` | 微博 |
| `other` | `string` | 其他或未识别 |
