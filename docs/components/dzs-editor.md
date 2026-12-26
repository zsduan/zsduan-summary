<script setup lang="ts">
import EditorDemo from '../demos/editor-demo.vue'
import { useData } from 'vitepress'
const { isDark } = useData()
</script>

# Editor 富文本编辑器

使用本地自托管 TinyMCE。运行代码、中文语言包和皮肤随组件包附带，不接 Tiny Cloud，不需要云端 API key，也不再依赖原项目的 `/public/tinymce` 路径。

## 基础引入

<DemoBlock default-open>
<ClientOnly><EditorDemo :theme-dark="isDark" /></ClientOnly>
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
<ClientOnly><EditorDemo variant="manual" :theme-dark="isDark" /></ClientOnly>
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

## 暗黑模式

设置 `dark` 同时切换工具栏、菜单、弹窗和正文区域。下方开关可独立体验，其他示例跟随文档站主题。皮肤随组件本地提供，无需额外下载。

<DemoBlock>
<ClientOnly><EditorDemo variant="dark" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsEditor } from 'dzs-ui/dzs-editor'
import 'dzs-ui/theme-chalk/dzs-editor.css'

const content = ref('<p>支持暗黑模式</p>')
const dark = ref(true)
</script>

<template>
  <el-switch v-model="dark" active-text="暗黑模式" />
  <dzs-editor v-model="content" :dark="dark" />
</template>
```

</template>
</DemoBlock>

`dark` 默认为 `false`，需要跟随应用主题时传入自己的主题状态。动态切换会重新初始化编辑器，保留当前内容（含尚未手动保存的编辑），但撤销历史和光标位置会重置；不会主动触发保存。暗色模式使用内置皮肤，优先于 `options.theme`、`options.skin` 和 `options.content_css`；自定义 `options.content_style` 仍会追加生效。

## Word 和图片

默认工具栏包含“导入 Word”，支持真正的 `.docx` 文件，转换在本地完成；`.doc` 不能通过改扩展名使用。也可通过实例 `importWord(file)` 导入。

图片默认转为本地 data URL 保存在 HTML 中，不会自动请求原后台接口。需要服务器存储时传 `upload-image(file, progress)`，返回图片 URL 即可。

旧版 `formatselect / fontselect / fontsizeselect / autosave` 工具栏名会转换为当前版本名称。合并保留 `importword`、打印和帮助按钮，默认仅启用开源插件；原 Vue 3 示例中未附带授权的商业插件不再列入默认配置，可通过 `options` 接入项目已有的授权插件。

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| model-value | 默认 v-model；与旧版模型同时传入时优先 | `string` | `undefined` | — |
| value | 兼容 v-model:value | `string` | `undefined` | — |
| height | 高度；数字按 px 处理 | `number \| string` | `500` | — |
| width | 宽度；数字按 px 处理 | `number \| string` | `'100%'` | — |
| show-save | 显示保存栏 | `boolean` | `true` | — |
| show_save | 兼容原版保存栏属性，优先于 show-save | `boolean` | `undefined` | — |
| auto-save | 编辑时同步模型 | `boolean` | `true` | — |
| placeholder | 输入占位文字 | `string` | `'请输入内容'` | — |
| plugins | TinyMCE 插件配置 | `string \| string[]` | `undefined` | — |
| toolbar | TinyMCE 工具栏配置 | `string \| string[]` | `undefined` | — |
| options | 组件配置，详见上方示例 | `RawEditorOptions` | `{}` | — |
| readonly | 只读状态 | `boolean` | `false` | — |
| dark | 启用本地暗色皮肤，覆盖工具栏、弹出菜单与正文；支持动态切换 | `boolean` | `false` | `true / false` |
| escape-quotes | 启用旧版引号转义兼容 | `boolean` | `false` | — |
| language | 编辑器语言 | `string` | `'zh_CN'` | — |
| language-url | 自定义语言包地址 | `string` | `undefined` | — |
| production_url | 兼容外部本地静态资源前缀 | `string` | `''` | — |
| license-key | TinyMCE 自托管许可证标识；不需要 Cloud API key | `string` | `'gpl'` | — |
| upload-image | 自定义图片上传，返回图片 URL | `(file: File, progress: (percentage: number) => void) => string \| Promise<string>` | `undefined` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `value: string` | `void` |
| update:value | 同步对应 v-model | `value: string` | `void` |
| save | 手动或实时保存后的 HTML | `value: string` | `void` |
| change | 内容或状态变化 | `value: string` | `void` |
| ready | 初始化或绘制完成 | `editor: Editor` | `void` |
| error | 发生错误 | `error: Error` | `void` |
| word-import | 导入的 HTML、原始 File | `html: string, file: File` | `void` |

## Slots

无公开插槽。

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `getContent` | 获取当前内容 | 无 | `string` |
| `setContent` | 替换内容 | `value: string` | `void` |
| `save` | 同步内容并触发保存事件 | 无 | `string` |
| `focus` | 聚焦 | `atEnd?: boolean` | `void` |
| `getEditor` | 获取 TinyMCE 实例 | 无 | `Editor \| undefined` |
| `importWord` | 读取 Word 并导入 HTML | `file: File` | `Promise<string>` |

