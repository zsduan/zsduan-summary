<script setup lang="ts">
import SlideVerificationDemo from '../demos/slide-verification-demo.vue'
</script>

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

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `boolean` | `undefined` | — |
| is-show | 兼容 v-model:is-show | `boolean` | `undefined` | — |
| error-range | 拼图允许误差，px | `number` | `8` | — |
| images | 拼图背景图片列表 | `string[]` | `内置 5 张图片` | — |
| puzzle-size | 拼图块大小，px | `number` | `42` | — |
| success-delay | 成功后关闭延迟，ms | `number` | `650` | — |
| title | 标题 | `string` | `'安全验证'` | — |
| auto-close | 成功后自动关闭 | `boolean` | `true` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `visible: boolean` | `void` |
| update:isShow | 同步对应 v-model | `visible: boolean` | `void` |
| success | 触发 success 时通知 | 无 | `void` |
| fail | 触发 fail 时通知 | 无 | `void` |
| close | 关闭时触发 | 无 | `void` |

## Slots

无公开插槽。

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `show` | 显示 | 无 | `void` |
| `close` | 关闭 | 无 | `void` |
| `reset` | 重置状态 | 无 | `void` |
| `verify` | 验证当前拼图位置 | 无 | `boolean` |

