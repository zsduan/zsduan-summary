<script setup lang="ts">
import { withBase } from 'vitepress'
import { directiveGroups } from '../.vitepress/catalog'
</script>

# Vue 指令

按使用场景查找指令，点击名称查看交互示例和按需引入方式。

<div v-for="group in directiveGroups" :key="group.text">
  <h2 :id="group.text">{{ group.text }}</h2>
  <ul>
    <template v-for="page in group.pages" :key="page.link">
      <li v-for="item in page.items" :key="item.api">
        <a :href="withBase(page.link + '.html')">{{ item.title }}</a> <code>{{ item.api }}</code>
      </li>
    </template>
  </ul>
</div>

## 注册指令

使用 `app.use(DzsUI)` 安装完整组件库后即可直接使用全部指令。单独使用指令时可注册 `DzsDirectives` 插件。

```ts
import { createApp } from 'vue'
import App from './App.vue'
import { DzsDirectives } from 'dzs-ui/directives'

createApp(App).use(DzsDirectives).mount('#app')
```

也可以只注册所需的指令。

```ts
import { focusDirective } from 'dzs-ui/directives'

app.directive('dzs-focus', focusDirective)
```
