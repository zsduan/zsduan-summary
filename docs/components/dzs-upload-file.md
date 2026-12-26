<script setup lang="ts">
import UploadFileDemo from '../demos/upload-file-demo.vue'
</script>

# UploadFile 文件上传

沿用原组件的 `el-upload`，改为 Vue 3 写法，保留拖拽、按钮、手机端、详情和自定义上传。

## 基础引入

<DemoBlock default-open>
<ClientOnly><UploadFileDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsUploadFile } from 'dzs-ui/dzs-upload-file'
import type { DzsUploadFileItem } from 'dzs-ui/dzs-upload-file'
import 'dzs-ui/theme-chalk/dzs-upload-file.css'

const files = ref<DzsUploadFileItem[]>([])
</script>

<template>
  <dzs-upload-file v-model="files" :auto-upload="false" :limit="3" />
</template>
```

</template>
</DemoBlock>

与原来一致，`auto-upload` 默认 `true`，设置 `action` 即可上传。示例显式关闭自动上传，只在本地选择文件。仍可使用 `v-model:value`。

## 按钮模式

<DemoBlock>
<ClientOnly><UploadFileDemo variant="button" /></ClientOnly>
<template #source>

```vue
<dzs-upload-file v-model="files" is-button :auto-upload="false" :limit="3" />
```

</template>
</DemoBlock>

## 自定义上传

<DemoBlock>
<ClientOnly><UploadFileDemo variant="custom" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import type { FileUploadHandler } from 'dzs-ui/dzs-upload-file'

const upload: FileUploadHandler = (file, success, error) => {
  // 替换为实际业务接口，原始文件为 file.raw。
  setTimeout(() => success({ url: file.url }), 400)
}
</script>

<template>
  <dzs-upload-file v-model:value="files" :upload-fun="upload" open-upload-fun :limit="3" />
</template>
```

</template>
</DemoBlock>

兼容 `uploadFun(file, success, deleteFile)`，第三个回调传数字时仍按下标删除；传 Error 时报告失败。也支持返回上传结果的 Promise。每个文件只调用一次自定义上传，避免与自动请求重复。

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `DzsUploadValue` | `undefined` | — |
| value | 兼容 v-model:value | `DzsUploadValue` | `undefined` | — |
| action | 上传地址 | `string` | `'#'` | — |
| limit | 最多文件数 | `number` | `1` | — |
| max-size | 最大文件大小：图片单位 MB；附件单位字节 | `number` | `5 * 1024 * 1024` | — |
| auto-upload | 自动上传；自定义上传时由回调接管 | `boolean` | `true` | — |
| disabled | 禁用组件 | `boolean` | `false` | — |
| status | 状态；details 表示详情 | `string` | `'add'` | — |
| upload-fun | 自定义上传函数 (file, success, error) | `UploadHandler` | `undefined` | — |
| open-upload-fun | 兼容原版自定义上传开关 | `boolean` | `false` | — |
| headers | 上传请求头 | `Record<string, string>` | `{}` | — |
| data | 额外上传表单数据 | `Record<string, string \| number \| boolean \| Blob>` | `{}` | — |
| name | 上传文件字段名 | `string` | `'file'` | — |
| with-credentials | 上传时携带凭据 | `boolean` | `false` | — |
| multiple | 允许多选 | `boolean` | `undefined` | — |
| max-size | 最大文件大小：图片单位 MB；附件单位字节 | `number` | `5 * 1024 * 1024` | — |
| file-type | 允许的文件扩展名或 MIME 列表 | `string[]` | `['doc', 'docx', 'ppt', 'pptx', 'zip', 'rar', 'pdf', 'xls', 'xlsx', 'txt', 'jpg', 'png', 'jpeg']` | — |
| is-phone | 手机端模式 | `boolean` | `false` | — |
| is-button | 按钮模式 | `boolean` | `false` | — |
| is-open-tip | 显示格式与大小提示 | `boolean` | `true` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `files: DzsUploadFileItem[]` | `void` |
| update:value | 同步对应 v-model | `files: DzsUploadFileItem[]` | `void` |
| change | 内容或状态变化 | `files: DzsUploadFileItem[]` | `void` |
| upload-success | 当前文件、响应 | `file: DzsUploadFileItem, response?: unknown` | `void` |
| upload-remove | 剩余文件数组、删除的文件 | `files: DzsUploadFileItem[], removed: DzsUploadFileItem` | `void` |
| exceed | 本次选择的 File 数组、当前文件数组 | `selected: File[], files: DzsUploadFileItem[]` | `void` |
| error | 发生错误 | `error: Error, file?: DzsUploadFileItem` | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `default` | 默认内容 | 无 | VNode 内容 |
| `tip` | 自定义 tip 区域 | 无 | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `submit` | 提交上传队列 | 无 | `Promise<void>` |
| `clearFiles` | 清空文件列表 | 无 | `void` |
| `remove` | 按文件对象或标识移除 | `file: DzsUploadFileItem \| number \| string` | `void` |
| `getFiles` | 获取文件列表副本 | 无 | `DzsUploadFileItem[]` |

