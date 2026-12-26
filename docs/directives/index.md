# Vue 指令

当前提供以下 Vue 3 指令：

- `v-dzs-debounce`：输入或事件防抖。
- `v-dzs-throttle`：事件节流。
- `v-dzs-auto-expand`：内容高度展开与收起。
- `v-version`：按应用版本显示内容。
- `v-longpress`：鼠标或触屏长按触发。

安装完整组件库后可以直接使用。只导入指令时，先注册插件：

```ts
import { createApp } from 'vue'
import App from './App.vue'
import { DzsDirectives } from 'dzs-ui/directives'

createApp(App).use(DzsDirectives).mount('#app')
```

每个指令的参数和独立导入方法见左侧对应页面。
