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

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| height | 组件高度，支持 px、vh、百分比或数字 | 100% |
| enable-pull-down-refresh | 允许桌面／手机下拉刷新 | true |
| enable-reach-bottom | 允许触底加载 | false |
| reach-bottom-distance | 距滚动容器底部多少 px 触发加载；兼容 `onReachBottomDistance` | 20 |
| refresh-header-height | 拉出区域高度，兼容 `pullDownRefreshHeight` | 50 |
| refresh-background-color | 刷新区域背景 | Element Plus 浅灰 |
| success-duration | 刷新成功状态显示多久，毫秒；0 立即收起 | 600 |
| finished | 没有更多数据，不再请求 | false |
| disabled | 禁用手势和底部加载 | false |
| on-pull-down-refresh | 刷新回调 `({ finish, fail })`，也可返回 Promise | — |
| on-reach-bottom | 加载回调 `({ finish, fail })`，也可返回 Promise | — |
| refresh-fun-loading | 兼容旧版开始刷新回调 | — |

## Events 与实例方法

| 事件 / 方法 | 作用 |
| --- | --- |
| refresh(controls) | 下拉达到阈值时发出；也可程序化调用 `refresh()` |
| load-more(controls) | 触底加载；也可调用实例 `loadMore()` |
| refresh-success / load-success | 对应成功完成时触发 |
| error(cause, action) | 回调同步 throw 或 Promise reject |
| finishRefresh(success?) / finishLoadMore(result?) | 主动结束当前请求 |
| stopPullDownRefresh(success?) / stopLoadMore(result?) | 兼容原实例方法名 |
| reset() / checkBottom() | 重置状态 / 主动检查滚动位置 |

旧组件在 3 秒、5 秒后自动关闭刷新和加载的行为已移除：组件现在等待真实请求完成。旧 `onPullDownRefresh/onReachBottom` 回调名称、`refreshFunLoading`、`pullDownRefreshHeight`、`onReachBottomDistance`、`refreshHeader/loadMore` 插槽均兼容。
