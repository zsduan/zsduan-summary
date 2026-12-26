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

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| model-value / value | 单个 URL、URL 数组、图片对象数组；支持两种 v-model | [] |
| upload-url / up-file / action | 上传接口地址，优先级从左到右 | 空字符串 |
| img-width / img-height | 缩略图尺寸，字符串或 px 数字 | 80px / 80px |
| img-style | 兼容旧版样式字符串，设置时优先于宽高 | — |
| limit / max-size | 最多张数 / 单张最大 MB | 1 / 3 |
| img-type | MIME 或扩展名列表，逗号分隔 | image/jpeg,image/png,image/gif |
| auto-upload | 自动向接口上传；false 时可本地选择或调用 submit | true |
| upload-fun | 自定义上传；存在时优先于默认请求 | — |
| open-upload-fun | 兼容旧版自定义上传开关 | false |
| status / disabled | details 模式或禁用后不可添加删除 | add / false |
| headers / data / name | 请求头、额外表单数据、文件字段名 | {} / {} / file |
| with-credentials | 跨域请求携带凭据 | false |
| multiple | 多选；不传时按 limit 是否大于 1 判断 | 自动 |

## Events

| 事件 | 参数 |
| --- | --- |
| update:modelValue / update:value / change | 规范化图片对象数组 |
| upload-success | 当前图片对象、服务端响应（本地模式无响应） |
| upload-remove | 剩余数组、被删除的图片对象 |
| preview | 正在预览的图片对象 |
| exceed | 本次选择的 File 数组、当前图片数组 |
| error | Error、当前图片（如有） |

本地选图返回的 blob URL 只用于预览，保存到后台前需调用自己的上传接口。删除和卸载会释放组件创建的临时地址，不会修改父组件传入的数组。

## Slots 与实例方法

`default` 自定义选择区域，`tip` 自定义提示，其余插槽和未声明属性透传至 `el-upload`。

组件 ref 提供 `submit()`、`clearFiles()`、`remove(fileOrUid)`、`preview(file)`、`getFiles()`。
