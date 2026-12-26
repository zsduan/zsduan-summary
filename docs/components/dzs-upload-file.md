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

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| model-value / value | URL、URL 数组或文件对象数组 | [] |
| action | 上传接口，由 el-upload 发送请求 | # |
| limit | 最多文件数 | 1 |
| max-size | 最大文件大小，沿用原来的字节单位 | 5 * 1024 * 1024 |
| file-type | 扩展名数组，按文件名最后一段校验，支持大写扩展名 | doc/docx/ppt/pptx/zip/rar/pdf/xls/xlsx/txt/jpg/png/jpeg |
| auto-upload | 是否自动上传；false 可本地选取或调用 submit | true |
| upload-fun / open-upload-fun | 自定义上传函数 / 原版开关 | — / false |
| is-button / is-phone / is-open-tip | 按钮模式 / 手机端 / 显示提示 | false / false / true |
| status / disabled | details 时只展示列表；禁用 | add / false |
| multiple | 多选；不传按 limit 判断 | 自动 |
| headers / data / name / with-credentials | el-upload 请求配置 | {} / {} / file / false |

图片组件的 `maxSize` 单位为 MB，文件组件沿用字节，避免迁移后原有参数失效。格式与大小校验同样覆盖本地选取和自定义上传。

## Events、Slots 与实例方法

| 事件 | 参数 |
| --- | --- |
| update:modelValue / update:value / change | 当前文件数组 |
| upload-success | 当前文件、响应 |
| upload-remove | 剩余文件数组、删除的文件 |
| exceed | 本次选择的 File 数组、当前文件数组 |
| error | Error、当前文件（如有） |

`default` 自定义上传区，`tip` 自定义提示，其余插槽和未声明属性透传至 `el-upload`。

组件 ref 提供 `submit()`、`clearFiles()`、`remove(fileOrUid)`、`getFiles()`。本地 URL 用于临时预览，持久化前需上传至自己的接口。
