# Markdown 编辑器

合并两个旧项目的 Markdown 编辑、只读预览和 AI 流式输出。引擎、图标字体与代码高亮已本地化，使用者无需再安装 mavon-editor，也不依赖它默认的外部 CDN。

## 基础引入

<DemoBlock default-open>
<ClientOnly><MarkdownDemo /></ClientOnly>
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
<ClientOnly><MarkdownDemo variant="preview" /></ClientOnly>
<template #source>

```vue
<dzs-markdown :value="content" is-preview code-style="github" />
```

</template>
</DemoBlock>

## 流式输出

逐字输出分批追加的消息，兼容旧数据中的 `end` 和 `isEnd`，不会再修改传入消息的 `message`。

<DemoBlock>
<ClientOnly><MarkdownDemo variant="stream" /></ClientOnly>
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

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| model-value / value | Markdown 内容，支持两种 v-model 写法 | 空字符串 |
| height / width | 字符串尺寸或数字（px） | auto / 100% |
| placeholder / font-size | 提示词、字号 | 请输入… / 14px |
| is-preview | 只读预览，隐藏编辑工具栏 | false |
| code-style | dark / github / atom-one-dark / atom-one-light | dark |
| ishljs | 启用本地代码高亮 | true |
| preview-background | 预览背景 | #ffffff |
| markdown-option | 工具栏开关，合并默认开关 | {} |
| options | 额外 mavon-editor 配置；可自行指定 externalLink / subfield 等 | {} |
| ai-stream / stream-list | 开启逐字输出及消息数组 | false / [] |
| typing-speed | 每个字符的等待毫秒数 | 16 |
| upload-image | `(file, position) => Promise<string> / string`，返回图片地址 | — |
| escape-quotes | 兼容旧后台的单引号实体编码；默认保留原始 Markdown | false |

代码高亮和 KaTeX 公式资源已随包本地化，默认不请求外部 CDN；也可通过 `options.externalLink` 指定项目自己的资源。

## Events

| 事件 | 参数 / 说明 |
| --- | --- |
| update:modelValue / update:value | 内容同步 |
| change | Markdown 内容，及引擎提供时的 HTML |
| save | 保存内容；兼容旧事件 sava、onSave |
| img-add | 图片位置、File；可配合实例 insertImage 回填 URL |
| stream-end | 流结束后的内容 |
| ready / error | 底层实例 / Error |

## Slots 与实例方法

该组件使用 Markdown 引擎自带工具栏，不提供额外插槽。通过 ref 可调用 `getContent()`、`setContent(text)`、`save()`、`insertImage(position, url)`、`resetStream()`；`editorRef` 为底层实例。
