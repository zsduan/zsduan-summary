# SlideVerification 滑动验证

拼图滑动验证弹窗，桌面和触屏统一使用 Pointer Events。拖动位置按动画帧合并更新，避免鼠标快速移动时频繁触发同步布局。

## 基础引入

```ts
import { DzsSlideVerification } from 'dzs-ui/dzs-slide-verification'
import 'dzs-ui/theme-chalk/dzs-slide-verification.css'
```

## 交互示例

<DemoBlock default-open>
<ClientOnly><SlideVerificationDemo /></ClientOnly>
<template #source>

```vue
<dzs-slide-verification
  v-model="visible"
  :error-range="8"
  @success="onVerified"
  @fail="onRetry"
  @close="visible = false"
/>
```

</template>
</DemoBlock>

鼠标按住滑块或触屏拖动拼图。组件使用指针捕获，指针移出滑块后仍持续跟踪；松开后按 `errorRange` 判断结果。失败后短暂显示错误并复位，成功后按配置自动关闭。生产环境应由服务端校验业务结果，前端滑块只负责交互体验。

## Props、事件与方法

| 名称 | 说明 | 默认值 |
| --- | --- | --- |
| model-value / is-show | 弹窗显示状态；推荐 `v-model` | false |
| error-range | 滑块位置允许误差，px | 8 |
| images | 背景图地址数组 | 组件内置图片 |
| puzzle-size | 拼图块边长，px | 42 |
| success-delay | 成功后自动关闭等待时间，ms | 650 |
| title | 弹窗标题 | 安全验证 |
| auto-close | 成功后自动关闭 | true |

事件：`success`、`fail`、`close`、`update:modelValue`、`update:isShow`。实例方法：`show()`、`close()`、`reset()`、`verify()`。
