<script setup lang="ts">
import PullToRefreshDemo from '../demos/pull-to-refresh-demo.vue'
</script>

# PullToRefresh 下拉刷新

支持桌面鼠标和手机触摸。在滚动容器顶部下拉达到阈值后调用刷新函数；靠近底部可按距离触发加载更多。请求成功、失败与结束由业务显式回调，组件不使用固定超时伪装完成。

## 基础引入

```ts
import { DzsPullToRefresh } from 'dzs-ui/dzs-pull-to-refresh'
import 'dzs-ui/theme-chalk/dzs-pull-to-refresh.css'
```

## 鼠标／触摸刷新、底部加载和自定义高度

<DemoBlock default-open>
<ClientOnly><PullToRefreshDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsPullToRefresh } from 'dzs-ui/dzs-pull-to-refresh'
import type { DzsPullToRefreshExpose, DzsRefreshControls, DzsLoadMoreControls } from 'dzs-ui/dzs-pull-to-refresh'
import 'dzs-ui/theme-chalk/dzs-pull-to-refresh.css'
const refresh = ref<DzsPullToRefreshExpose>()
const rows = ref<string[]>([])
function onRefresh(done: DzsRefreshControls) {
  fetchRows().then(data => { rows.value = data; done.finish() }, done.fail)
}
function onLoadMore(done: DzsLoadMoreControls) {
  fetchNextPage().then(({ data, finished }) => { rows.value.push(...data); done.finish({ finished }) }, done.fail)
}
</script>
<template>
  <dzs-pull-to-refresh
    ref="refresh" height="420px" enable-reach-bottom
    :reach-bottom-distance="64" :refresh-header-height="72"
    :on-pull-down-refresh="onRefresh" :on-reach-bottom="onLoadMore"
  >
    <template #refresh-header="{ state, distance, finish }">
      {{ state === 'ready' ? '松开刷新' : '下拉刷新' }} · {{ Math.round(distance) }}px
    </template>
    <template #load-more="{ state, loading, finished, loadMore }">
      <button v-if="state === 'error'" @click="loadMore">加载失败，点击重试</button>
      <span v-else-if="finished">没有更多内容</span>
      <span v-else-if="loading">正在加载…</span>
      <span v-else>上拉加载更多</span>
    </template>
    <div v-for="row in rows" :key="row">{{ row }}</div>
  </dzs-pull-to-refresh>
</template>
```

</template>
</DemoBlock>

桌面端在列表顶部按住鼠标向下拖；移动端直接下拉。内部列表使用真实滚动容器，非顶部不会启动刷新；输入框、按钮、链接及内部可滚动区域不会被刷新手势拦截。用户水平拖动时组件不抢事件。

刷新回调既支持 `done.finish()` / `done.fail()`，也可返回 Promise，Promise resolve/reject 会自动完成。回调不返回 Promise 时必须调用完成函数，成功提示按 `successDuration` 显示后收起；业务失败会进入 error 状态，允许再次下拉。失败不会发出成功事件。

## 自定义刷新区域与高度

`refresh-header-height` 控制可拉出的区域高度。优先使用 `#refresh-header`，也保留原 `#refreshHeader`；插槽参数 `{ state, distance, progress, text, refreshing, refresh, finish }`。不提供插槽时，显示内置文本和 spinner。背景色用 `refresh-background-color` 设置。默认区域在滚动内容上方，不占用列表布局高度。

加载插槽优先使用 kebab-case `#load-more`，旧 `#loadMore` 继续兼容；参数 `{ state, loading, finished, loadMore, finish }`。底部加载完成由 `done.finish()` 通知，不设超时。触底达到阈值后每次只触发一次：完成后滚离底部再回来可请求下一页；如果列表高度增加到视口外，也可继续滚动触发。`finished` 为 true 后不再请求。

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| height | 高度；数字按 px 处理 | `string \| number` | `'100%'` | — |
| disabled | 禁用组件 | `boolean` | `false` | — |
| enable-pull-down-refresh | 允许鼠标与触摸下拉刷新 | `boolean` | `true` | — |
| enable-reach-bottom | 开启触底加载 | `boolean` | `false` | — |
| reach-bottom-distance | 距底部多少 px 触发；优先于旧别名 | `number` | `undefined` | — |
| on-reach-bottom-distance | 旧版触底距离别名 | `number` | `20` | — |
| refresh-header-height | 拉出区域高度，px；优先于旧别名 | `number` | `undefined` | — |
| pull-down-refresh-height | 旧版刷新区域高度 | `number` | `50` | — |
| refresh-background-color | 刷新区域背景色 | `string` | `'var(--el-fill-color-light, #f5f7fa)'` | — |
| success-duration | 成功状态停留时间，ms；0 立即结束 | `number` | `600` | — |
| finished | 没有更多数据 | `boolean` | `false` | — |
| on-pull-down-refresh | 刷新回调；使用 controls.finish/fail 或返回 Promise | `(controls: DzsRefreshControls) => void \| Promise<unknown>` | `undefined` | — |
| on-reach-bottom | 加载回调；使用 controls.finish/fail 或返回 Promise | `(controls: DzsLoadMoreControls) => void \| Promise<unknown>` | `undefined` | — |
| refresh-fun-loading | 旧版开始刷新通知回调 | `() => void` | `undefined` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| refresh | 触发 refresh 时通知 | `controls: DzsRefreshControls` | `void` |
| load-more | 触发 load-more 时通知 | `controls: DzsLoadMoreControls` | `void` |
| refresh-success | 刷新成功 | 无 | `void` |
| load-success | 加载成功 | 无 | `void` |
| error | 发生错误 | `cause: unknown, action: 'refresh' \| 'load-more'` | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `header` | 自定义 header 区域 | 无 | VNode 内容 |
| `refresh-header` | 自定义 refresh-header 区域 | `{ state: DzsRefreshState, distance: number, progress: number, text: string, refreshing: boolean, refresh: () => boolean, finish: (success?: boolean) => void }` | VNode 内容 |
| `refreshHeader` | 自定义 refreshHeader 区域 | `{ state: DzsRefreshState, distance: number, progress: number, refreshing: boolean, height: number, finish: (success?: boolean) => void }` | VNode 内容 |
| `default` | 默认内容 | 无 | VNode 内容 |
| `load-more` | 自定义 load-more 区域 | `{ state: DzsLoadMoreState, loading: boolean, finished: boolean, loadMore: () => boolean, finish: (result?: boolean \| DzsLoadMoreResult) => void }` | VNode 内容 |
| `loadMore` | 自定义 loadMore 区域 | `{ state: DzsLoadMoreState, loading: boolean, finished: boolean, loadMore: () => boolean, finish: (result?: boolean \| DzsLoadMoreResult) => void }` | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `refresh` | 刷新或开始刷新；布尔返回值表示是否成功启动 | 无 | `boolean` |
| `loadMore` | 主动加载更多，返回是否成功启动 | 无 | `boolean` |
| `finishRefresh` | 结束刷新，success 默认 true | `success?: boolean` | `void` |
| `finishLoadMore` | 结束加载，可标记 success/finished | `result?: boolean \| DzsLoadMoreResult` | `void` |
| `stopPullDownRefresh` | 兼容 finishRefresh | `success?: boolean` | `void` |
| `stopLoadMore` | 兼容 finishLoadMore | `result?: boolean \| DzsLoadMoreResult` | `void` |
| `checkBottom` | 主动检查触底 | 无 | `void` |
| `reset` | 重置状态 | 无 | `void` |

### 实例状态

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `scrollRef` | `Ref<HTMLElement \| undefined>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |
| `refreshState` | `Ref<DzsRefreshState>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |
| `loadState` | `Ref<DzsLoadMoreState>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |
| `distance` | `Ref<number>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |
| `dragging` | `Ref<boolean>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |
| `isRefreshing` | `ComputedRef<boolean>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |
| `isLoadingMore` | `ComputedRef<boolean>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |

