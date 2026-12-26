<script setup lang="ts">
import UploadImgDemo from '../demos/upload-img-demo.vue'
</script>

# UploadImg 图片上传

基于 Element Plus 的 `el-upload` 和 `el-dialog`，保留原组件接口，使用 Vue 3 写法。支持本地选择、接口上传、自定义回调、图片预览及详情模式。

## 基础引入

<DemoBlock default-open>
<ClientOnly><UploadImgDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsUploadImg } from 'dzs-ui/dzs-upload-img'
import type { DzsUploadImage } from 'dzs-ui'
import 'dzs-ui/theme-chalk/dzs-upload-img.css'

const images = ref<DzsUploadImage[]>([])
</script>

<template>
  <dzs-upload-img v-model="images" :auto-upload="false" :limit="3" :max-size="3" />
</template>
```

</template>
</DemoBlock>

与原组件一致，`auto-upload` 默认 `true`，设置 `upload-url`（或旧版 `up-file`）后由 `el-upload` 上传。示例显式设置 `:auto-upload="false"`，只在本地选择图片，不发送请求。

## 自定义上传

兼容旧版 `uploadFun(file, success)` 回调，也支持直接返回上传结果的 Promise。选图时先校验格式、大小和数量，再调用上传方法。

<DemoBlock>
<ClientOnly><UploadImgDemo variant="custom" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import type { ImageUploadHandler } from 'dzs-ui'

// 此处模拟上传；实际项目替换为自己的接口。
const upload: ImageUploadHandler = (file, success, error) => {
  setTimeout(() => success({ url: file.url }, file), 450)
}
</script>

<template>
  <dzs-upload-img v-model:value="images" :upload-fun="upload" open-upload-fun :limit="3" />
</template>
```

</template>
</DemoBlock>

支持返回 URL 字符串、`{ path, url }` 或 `{ data: { path, url } }`。回调的第二个参数可覆盖 `url` 等字段，保留原后台中 `success(response, fileInfo)` 的写法。

## 详情与预览

`status="details"` 隐藏添加和删除按钮，仍可以点击图片预览。预览窗口可点击关闭、按 Esc 关闭。

<DemoBlock>
<ClientOnly><UploadImgDemo variant="details" /></ClientOnly>
<template #source>

```vue
<dzs-upload-img :value="imageUrls" status="details" :limit="3" :img-width="100" :img-height="90" />
```

</template>
</DemoBlock>

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `DzsUploadValue` | `undefined` | — |
| value | 兼容 v-model:value | `DzsUploadValue` | `undefined` | — |
| action | 上传地址 | `string` | `'#'` | — |
| limit | 最多文件数 | `number` | `1` | — |
| max-size | 最大文件大小：图片单位 MB；附件单位字节 | `number` | `3` | — |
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
| upload-url | 图片上传接口地址，优先级高于 up-file 和 action | `string` | `''` | — |
| up-file | 旧版上传地址别名，优先级高于 action | `string` | `''` | — |
| img-width | 缩略图宽度 | `string \| number` | `'80px'` | — |
| img-height | 缩略图高度 | `string \| number` | `'80px'` | — |
| img-style | 附加图片样式字符串 | `string` | `undefined` | — |
| max-size | 最大文件大小：图片单位 MB；附件单位字节 | `number` | `3` | — |
| img-type | 允许的图片 MIME 或扩展名，逗号分隔 | `string` | `'image/jpeg,image/png,image/gif'` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `files: DzsUploadImage[]` | `void` |
| update:value | 同步对应 v-model | `files: DzsUploadImage[]` | `void` |
| change | 内容或状态变化 | `files: DzsUploadImage[]` | `void` |
| upload-success | 当前图片对象、服务端响应（本地模式无响应） | `file: DzsUploadImage, response?: unknown` | `void` |
| upload-remove | 剩余数组、被删除的图片对象 | `files: DzsUploadImage[], removed: DzsUploadImage` | `void` |
| preview | 正在预览的图片对象 | `file: DzsUploadImage` | `void` |
| exceed | 本次选择的 File 数组、当前图片数组 | `selected: File[], files: DzsUploadImage[]` | `void` |
| error | 发生错误 | `error: Error, file?: DzsUploadImage` | `void` |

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
| `remove` | 按文件对象或标识移除 | `file: DzsUploadImage \| number \| string` | `void` |
| `preview` | 打开图片预览 | `file: DzsUploadImage` | `void` |
| `getFiles` | 获取文件列表副本 | 无 | `DzsUploadImage[]` |

