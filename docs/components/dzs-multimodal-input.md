<script setup lang="ts">
import MultimodalInputDemo from '../demos/multimodal-input-demo.vue'
import MultimodalInputCustomDemo from '../demos/multimodal-input-custom-demo.vue'
</script>

# MultimodalInput 多模态输入框

在同一个输入框中编写多行消息、切换模型、选择质量和添加附件。输入 `@` 可选择功能，按 Esc 保留原文。Enter 发送，Shift + Enter 换行。

## 基础引入

试试顶部快捷方式、附件和停止按钮。示例只在浏览器中模拟上传和生成，不会向服务器发送文件或消息。

<DemoBlock default-open>
<ClientOnly><MultimodalInputDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsMultimodalInput } from 'dzs-ui/dzs-multimodal-input'
import type { DzsMultimodalMessage, DzsMultimodalModel, DzsMultimodalShortcut } from 'dzs-ui/dzs-multimodal-input'
import 'dzs-ui/theme-chalk/dzs-multimodal-input.css'

const text = ref('')
const model = ref('general')
const running = ref(false)
const shortcuts: DzsMultimodalShortcut[] = [
  { label: '总结这份文件', value: '总结这份文件，', icon: 'hot' },
  { label: '写推广文案', value: '帮我写一段推广文案，', icon: 'promotion' },
  { label: '帮我润色', value: '帮我润色，' },
  { label: '提取待办事项', value: '提取待办事项，' },
]
const models: DzsMultimodalModel[] = [
  { label: '通用模型', value: 'general', description: '适合日常问答与文件分析' },
  { label: '快速模型', value: 'fast', description: '适合简短问题，响应更快', qualities: ['low', 'medium'] },
  { label: '文本模型', value: 'text', description: '适合写作、翻译与润色', qualities: [] },
]
const mentions = [
  { label: '搜索', value: 'search', description: '查找相关资料' },
  { label: '翻译', value: 'translate' },
]
function send(message: DzsMultimodalMessage) {
  console.log(message.text, message.files, message.model, message.quality)
  running.value = true
}
</script>

<template>
  <dzs-multimodal-input v-model="text" v-model:model="model" :models="models"
    :shortcuts="shortcuts" :mentions="mentions" show-quality :max-length="100" :show-stop="running"
    @send="send" @stop="running = false" />
</template>
```

</template>
</DemoBlock>

快捷方式的 `icon` 可选 `'hot'`（火焰）、`'promotion'`（扩音器）或自定义 Vue 图标组件。省略时只显示文字。点击后会用 `value` 替换当前草稿并聚焦输入框，未设置 `value` 时使用 `label`。如需自定义点击行为，可使用 `#top` 插槽。

工具栏从左到右依次是加号、模型、强度和 `left` 插槽。模型可通过 `description` 在下拉列表中补充用途说明。

开启 `show-quality` 后，强度图标用一到四格表示低、中、高、超高四档。未设置 `qualities` 时显示全部档位，空数组隐藏该模型的强度选择。切换模型时尽量保留原档位，超出范围则选择第一个可用档位。

## 添加附件

点击加号直接选择文件。未设置上传方式时，附件随 `send` 事件交给业务层，可从 `files[i].raw` 读取原始文件。设置 `action` 后自动使用 `multipart/form-data` 发送 POST 请求，文件字段名为 `file`。

```vue
<dzs-multimodal-input v-model="text" action="/api/upload" :file-type="['png', 'pdf']" :limit="4" />
```

`upload-fun` 优先于 `action`，签名与 [文件上传](./dzs-upload-file) 一致。可以返回上传结果或 Promise，也可以使用 `success` 和 `error` 回调。上传中或列表中存在失败项时暂停发送，可移除附件后重新选择。

```vue
<script setup lang="ts">
import type { FileUploadHandler } from 'dzs-ui/dzs-upload-file'

const upload: FileUploadHandler = async file => {
  const data = new FormData()
  data.append('file', file.raw!)
  const response = await fetch('/api/upload', { method: 'POST', body: data })
  if (!response.ok) throw new Error('上传失败')
  return response.json()
}
</script>

<template>
  <dzs-multimodal-input :upload-fun="upload" @upload-error="error => console.error(error)" />
</template>
```

## 自定义发送和 @ 功能

设置 `:show-send="false"` 会隐藏默认按钮并关闭 Enter 发送。可在插槽中使用 `send()`，也可通过组件实例调用。`show-stop` 优先于 `show-send`，由业务层处理实际的请求中止与状态切换。发送后如需清空草稿和附件，调用 `clear()`。

<DemoBlock>
<ClientOnly><MultimodalInputCustomDemo /></ClientOnly>
<template #source>

```vue
<dzs-multimodal-input v-model="text" :show-send="!custom" :max-length="40" show-word-limit @send="send">
  <template #mention="{ select, close }">
    <button type="button" @click="select({ label: '日程', value: 'calendar' })">查看日程</button>
    <button type="button" @click="close()">取消</button>
  </template>
  <template #send-icon>➤</template>
  <template #after-send="{ canSend, send }">
    <button v-if="custom" type="button" :disabled="!canSend" @click="send()">发送消息</button>
  </template>
</dzs-multimodal-input>
```

</template>
</DemoBlock>

内置列表按 `label` 和 `value` 筛选，支持方向键和 Enter 选中。选择后仅替换光标前的 `@关键词`，并触发 `mention-select`。如需完全接管弹窗，省略 `mentions` 和 `#mention`，监听 `mention`，使用最新的上下文选择或取消。

```vue
<script setup lang="ts">
import { shallowRef } from 'vue'
import type { DzsMentionContext } from 'dzs-ui/dzs-multimodal-input'
const panel = shallowRef<DzsMentionContext>()
</script>

<template>
  <dzs-multimodal-input @mention="panel = $event" @mention-close="panel = undefined" />
  <div v-if="panel">
    当前关键词 {{ panel.keyword }}
    <button type="button" @click="panel.select({ label: '资料库', value: 'docs' })">资料库</button>
    <button type="button" @click="panel.close()">取消</button>
  </div>
</template>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 消息正文，支持 `v-model` | `string` | `''` |
| placeholder | 输入提示 | `string` | `'输入消息…'` |
| disabled | 禁用输入及内置操作 | `boolean` | `false` |
| shortcuts | 顶部快捷方式，每项包含 `label` 和可选的 `value`、`icon` | `DzsMultimodalShortcut[]` | `[]` |
| models | 模型列表，空数组隐藏选择器 | `DzsMultimodalModel[]` | `[]` |
| model | 选中的模型值，支持 `v-model:model` | `string` | 首个模型 |
| show-quality | 开启模型质量选择 | `boolean` | `false` |
| quality | 选中的质量，支持 `v-model:quality` | `'low' \| 'medium' \| 'high' \| 'ultra'` | 首个可用档位 |
| action | 自动上传地址 | `string` | — |
| upload-fun | 自定义上传 | `FileUploadHandler` | — |
| file-type | 允许的扩展名或 MIME 类型 | `string[]` | 不限 |
| multiple | 支持一次选择多个文件 | `boolean` | `true` |
| limit | 最大附件数量 | `number` | 不限 |
| max-size | 单个文件的字节上限 | `number` | 不限 |
| show-send | 显示发送按钮并启用 Enter 发送 | `boolean` | `true` |
| send-icon | 自定义发送图标 | `Component` | 向上箭头 |
| show-stop | 用停止按钮替换发送按钮 | `boolean` | `false` |
| mentions | 功能列表，每项包含 `label`、`value` 和可选的 `description` | `DzsMentionOption[]` | — |
| max-length | 输入上限，与原生 textarea 一样按 UTF-16 码元计数 | `number` | 不限 |
| show-word-limit | 有上限时，始终显示、隐藏或达到阈值显示 | `boolean \| 'auto'` | `'auto'` |
| word-limit-threshold | 自动显示的阈值百分数，取值 0–100 | `number` | `80` |

## Events

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| update:modelValue | 正文更新 | `string` |
| update:model | 模型变化 | `string \| undefined` |
| update:quality | 质量变化 | `DzsMultimodalQuality \| undefined` |
| send | 请求发送，允许仅发送附件 | `DzsMultimodalMessage`，包含 `text、files、model、quality` |
| stop | 点击停止按钮 | 无 |
| mention | 输入 @ 或修改关键词 | `DzsMentionContext`，包含 `keyword、start、end、select、close` |
| mention-select | 选中功能 | `DzsMentionOption` |
| mention-close | 关闭功能选择 | 无 |
| files-change | 附件列表更新 | `DzsUploadFileItem[]` |
| upload-success | 单个文件上传完成 | `file: DzsUploadFileItem, response?: unknown` |
| upload-error | 文件校验或上传失败 | `error: Error, file?: DzsUploadFileItem` |

## Slots

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| top | 自定义顶部快捷操作，优先于 `shortcuts` | `{ focus, clear }` |
| left | 左侧工具区内置控件之后 | `{ files, focus }` |
| before-send | 发送或停止按钮左侧 | `{ send, canSend }` |
| after-send | 发送或停止按钮右侧 | `{ send, canSend }` |
| send-icon | 替换发送图标，优先于 `send-icon` 属性 | — |
| stop-icon | 替换停止图标 | — |
| mention | 自定义弹窗内容，优先于内置列表 | `DzsMentionContext` |

## 实例方法

| 方法 | 说明 | 返回值 |
| --- | --- | --- |
| focus() | 聚焦输入框 | `void` |
| blur() | 移除焦点 | `void` |
| send() | 触发发送，与默认按钮共享校验逻辑 | `void` |
| clear() | 清空文本和附件 | `void` |
| clearFiles() | 清空附件 | `void` |
| getFiles() | 读取附件列表 | `DzsUploadFileItem[]` |
