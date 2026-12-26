<script setup lang="ts">
import MarkdownDemo from '../demos/markdown-demo.vue'
import { useData } from 'vitepress'
const { isDark } = useData()
</script>

# Markdown 编辑器

合并两个旧项目的 Markdown 编辑、只读预览和 AI 流式输出。引擎、图标字体与代码高亮已本地化，使用者无需再安装 mavon-editor，也不依赖它默认的外部 CDN。

## 基础引入

<DemoBlock default-open>
<ClientOnly><MarkdownDemo :theme-dark="isDark" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsMarkdown } from 'dzs-ui/dzs-markdown'
import 'dzs-ui/theme-chalk/dzs-markdown.css'

const content = ref('# 你好，Markdown\n\n支持 **编辑** 和实时预览。')
</script>

<template>
  <dzs-markdown v-model="content" height="380px" @save="console.log" />
</template>
```

</template>
</DemoBlock>

原来的 `v-model:value` 继续可用，普通 `v-model` 使用 `modelValue`。同时传入时以 `modelValue` 为准。

## 只读预览与主题

<DemoBlock>
<ClientOnly><MarkdownDemo variant="preview" :theme-dark="isDark" /></ClientOnly>
<template #source>

```vue
<dzs-markdown :value="content" is-preview code-style="github" />
```

</template>
</DemoBlock>

## 暗黑模式与导航目录

与富文本组件一样，传入 `dark` 即可开启暗色配色，工具栏、编辑区、预览区、目录和弹出层一起切换。底层提供背景色配置，没有完整的暗色模式，因此组件补充了文字、表格、菜单等样式。动态切换无需重建编辑器，保留内容。

<DemoBlock>
<ClientOnly><MarkdownDemo variant="dark" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsMarkdown } from 'dzs-ui/dzs-markdown'
import 'dzs-ui/theme-chalk/dzs-markdown.css'

const content = ref('# 支持暗黑模式\n\n可以继续编辑。')
const dark = ref(true)
</script>

<template>
  <el-switch v-model="dark" active-text="暗黑模式" />
  <dzs-markdown v-model="content" :dark="dark" height="380px" />
</template>
```

</template>
</DemoBlock>

编辑器内部的导航目录默认关闭，工具栏仍保留目录按钮，可以手动展开。需要初始展开时设置 `:navigation="true"`，也兼容 `:options="{ navigation: true }"`；显式 `navigation` 优先于旧配置。只读预览不展示目录。`code-style` 只控制代码高亮，`dark` 控制整个编辑器；暗色模式优先使用内置背景，切回浅色会恢复原背景配置。

## 流式输出

逐字输出分批追加的消息，兼容旧数据中的 `end` 和 `isEnd`，不会再修改传入消息的 `message`。

<DemoBlock>
<ClientOnly><MarkdownDemo variant="stream" :theme-dark="isDark" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { MarkdownStreamChunk } from 'dzs-ui'
const content = ref('')
const chunks = ref<MarkdownStreamChunk[]>([])
// 在自己的接口回调中追加：
// chunks.value.push({ message: '分段内容' })
// chunks.value.push({ isEnd: true })
</script>

<template>
  <dzs-markdown v-model="content" ai-stream :stream-list="chunks" is-preview />
</template>
```

</template>
</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `string` | `undefined` | — |
| value | 兼容 v-model:value | `string` | `undefined` | — |
| height | 高度；数字按 px 处理 | `string \| number` | `'auto'` | — |
| width | 宽度；数字按 px 处理 | `string \| number` | `'100%'` | — |
| placeholder | 输入占位文字 | `string` | `'请输入…'` | — |
| code-style | 代码高亮主题 | `'dark' \| 'github' \| 'atom-one-dark' \| 'atom-one-light'` | `'dark'` | `'dark' \| 'github' \| 'atom-one-dark' \| 'atom-one-light'` |
| font-size | 编辑字号 | `string` | `'14px'` | — |
| ishljs | 启用代码高亮 | `boolean` | `true` | — |
| is-preview | 只读预览 | `boolean` | `false` | — |
| dark | 整个编辑器使用暗色配色，支持动态切换 | `boolean` | `false` | `true / false` |
| navigation | 初始展开内部目录；显式设置优先于 options.navigation | `boolean` | `undefined`（未配置时关闭） | `true / false` |
| preview-background | 浅色模式的预览区背景；dark 开启时使用内置暗色背景 | `string` | `'#ffffff'` | — |
| markdown-option | Markdown 解析开关 | `Record<string, boolean>` | `{}` | — |
| options | 组件配置，详见上方示例 | `Record<string, unknown>` | `{}` | — |
| ai-stream | 开启逐字输出 | `boolean` | `false` | — |
| stream-list | 流式消息数组 | `MarkdownStreamChunk[]` | `[]` | — |
| typing-speed | 逐字输出间隔，单位 ms | `number` | `16` | — |
| escape-quotes | 启用旧版引号转义兼容 | `boolean` | `false` | — |
| upload-image | 自定义图片上传，返回图片 URL | `(file: File, position: number) => string \| Promise<string>` | `undefined` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `value: string` | `void` |
| update:value | 同步对应 v-model | `value: string` | `void` |
| save | 保存内容；兼容旧事件 sava、onSave | `value: string` | `void` |
| sava | 触发 sava 时通知 | `value: string` | `void` |
| onSave | 触发 onSave 时通知 | `value: string` | `void` |
| stream-end | 流结束后的内容 | `value: string` | `void` |
| change | 内容或状态变化 | `value: string, html?: string` | `void` |
| img-add | 图片位置、File；可配合实例 insertImage 回填 URL | `position: number, file: File` | `void` |
| ready | 初始化或绘制完成 | `editor: DzsMarkdownInstance \| undefined` | `void` |
| error | 发生错误 | `error: Error` | `void` |

## Slots

无公开插槽。

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `getContent` | 获取当前内容 | 无 | `string` |
| `setContent` | 替换内容 | `value: string` | `void` |
| `save` | 同步内容并触发保存事件 | 无 | `string` |
| `insertImage` | 在指定位置写入图片 | `position: number, url: string` | `void` |
| `resetStream` | 清空流式输出状态 | 无 | `void` |

### 实例状态

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `editorRef` | `Ref<DzsMarkdownInstance \| undefined>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |

