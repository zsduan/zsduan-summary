# Editor 富文本编辑器

使用本地自托管 TinyMCE。运行代码、中文语言包和皮肤随组件包附带，不接 Tiny Cloud，不需要云端 API key，也不再依赖原项目的 `/public/tinymce` 路径。

## 基础引入

<DemoBlock default-open>
<ClientOnly><EditorDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsEditor } from 'dzs-ui/dzs-editor'
import 'dzs-ui/theme-chalk/dzs-editor.css'

const content = ref('<p>开始编辑</p>')
</script>

<template>
  <dzs-editor v-model="content" :height="360" @save="console.log" />
</template>
```

</template>
</DemoBlock>

## 手动保存与自定义工具栏

关闭实时保存后，编辑时触发 `change`，点击工具栏或组件右上角的保存按钮才同步绑定值并触发 `save`。

<DemoBlock>
<ClientOnly><EditorDemo variant="manual" /></ClientOnly>
<template #source>

```vue
<dzs-editor
  v-model:value="content"
  :auto-save="false"
  :height="360"
  toolbar="undo redo save | bold italic | bullist numlist | link image | importword code"
  @save="onSave"
/>
```

</template>
</DemoBlock>

## Word 和图片

默认工具栏包含“导入 Word”，支持真正的 `.docx` 文件，转换在本地完成；`.doc` 不能通过改扩展名使用。也可通过实例 `importWord(file)` 导入。

图片默认转为本地 data URL 保存在 HTML 中，不会自动请求原后台接口。需要服务器存储时传 `upload-image(file, progress)`，返回图片 URL 即可。

旧版 `formatselect / fontselect / fontsizeselect / autosave` 工具栏名会转换为当前版本名称。合并保留 `importword`、打印和帮助按钮，默认仅启用开源插件；原 Vue 3 示例中未附带授权的商业插件不再列入默认配置，可通过 `options` 接入项目已有的授权插件。

## Props

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| model-value / value | HTML 内容，兼容 v-model:value | 空字符串 |
| height / width | 编辑器高度、外层宽度 | 500 / 100% |
| show-save / show_save | 保存栏；保留旧组件 show_save 别名 | true |
| auto-save | 实时保存开关初始状态，可通过界面切换 | true |
| readonly | 只读 | false |
| placeholder | 占位提示 | 请输入内容 |
| plugins | 开源插件名，string 或 string[] | 内置常用插件 |
| toolbar | 工具栏，支持 string 或 string[] | 内置完整工具栏 |
| options | TinyMCE 其他初始化选项，可扩展 setup 等 | {} |
| upload-image | `(file, progress) => Promise<string> / string` | 本地 data URL |
| language / language-url | 默认中文；可指定自己的语言资源 URL | zh_CN / — |
| production_url | 兼容原路径前缀，仅配置外部静态资源时使用 | 空字符串 |
| escape-quotes | 兼容旧后台 &#39; 编码，默认保留原始 HTML | false |
| license-key | TinyMCE 许可配置；与 Tiny Cloud API key 无关 | gpl |

随包的 TinyMCE 7 使用其 GPL 开源模式；有商业许可证的项目可传入自己的许可配置。

## Events

| 事件 | 说明 |
| --- | --- |
| update:modelValue / update:value | 保存时同步 HTML |
| change | 编辑内容变化 |
| save | 手动或实时保存后的 HTML |
| ready | 底层 TinyMCE 实例初始化完成 |
| word-import | 导入的 HTML、原始 File |
| error | 加载、初始化或导入失败的 Error |

## Slots 与实例方法

无额外插槽。通过组件 ref 使用 `getContent()`、`setContent(html)`、`save()`、`focus(atEnd?)`、`getEditor()` 和 `importWord(file)`。多个编辑器使用各自实例，不再依赖全局 activeEditor。
