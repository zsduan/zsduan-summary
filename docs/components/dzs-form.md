<script setup lang="ts">
import FormDemo from '../demos/form-demo.vue'
import FormAdvancedDemo from '../demos/form-advanced-demo.vue'
</script>

# Form 动态表单

迁移 summary 与 admin 两边的动态表单能力，以 admin 版为基础融合了复制粘贴、详情状态、横向搜索、响应式折叠和编辑器类型。表单配置仍使用原来的 `options.formProps` 与 `options.formItem` 结构。

## 基础引入

<DemoBlock default-open>
<ClientOnly><FormDemo /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DzsForm } from 'dzs-ui/dzs-form'
import 'dzs-ui/theme-chalk/dzs-form.css'

const value = ref({ name: 'dzs-ui' })
const options = {
  formProps: { labelWidth: '100px' },
  formItem: [
    { label: '名称', key: 'name', type: 'input', rules: [{ required: true, message: '请输入名称' }] },
    { label: '数量', key: 'count', type: 'number', defaultValue: 1 },
    { label: '启用', key: 'enabled', type: 'switch', defaultValue: true },
  ],
}
</script>

<template>
  <dzs-form v-model="value" :options="options" @submit="save" />
</template>
```

</template>
</DemoBlock>

支持校验、提交防抖、复制粘贴和表单值同步，按钮文案通过 `buttonText` 配置。

## 多层字段路径

<DemoBlock>
<ClientOnly><FormDemo variant="nested" /></ClientOnly>
<template #source>

```ts
const value = ref({
  user: { profile: { name: '张三' } },
  address: { city: '杭州' },
})

const options = {
  formItem: [
    { label: '姓名', key: 'user.profile.name', type: 'input' },
    { label: '城市', key: 'address.city', type: 'select', children: [
      { label: '杭州', value: '杭州' },
      { label: '上海', value: '上海' },
    ] },
    { label: '年龄', key: 'user.profile.age', type: 'number', defaultValue: 18 },
  ],
}
```

</template>
</DemoBlock>

字段 key 支持 `user.profile.name`、`contacts[0].phone` 等路径。读取、输入、校验、重置、复制粘贴和提交都会按路径操作；`0`、`false`、空数组等值不会被错误地当成未设置。

## 横向搜索表单

<DemoBlock>
<ClientOnly><FormDemo variant="inline" /></ClientOnly>
<template #source>

```vue
<dzs-form v-model="query" :options="searchOptions" inline @search="loadList" @reset="loadList" />
```

</template>
</DemoBlock>

`inline` 会显示搜索、重置和展开/收起按钮；窗口较窄时自动切换为纵向布局。

## 详情状态与复制粘贴

<DemoBlock>
<ClientOnly><FormDemo variant="details" /></ClientOnly>
<template #source>

```vue
<dzs-form v-model="value" status="details" :options="options" />
```

</template>
</DemoBlock>

`status="details"` 会把输入控件转换为文本，上传、富文本和 Markdown 分别使用只读预览。普通表单默认显示复制按钮，复制内容带配置签名，粘贴到字段结构不同的表单会被拒绝。`:copy-and-paste="false"` 可关闭。

## 选择、日期、时间、颜色和原生配置

<DemoBlock>
<ClientOnly><FormAdvancedDemo variant="types" /></ClientOnly>
<template #source>

```ts
const options: DzsFormOptions = {
  formProps: { labelWidth: '110px' },
  formItem: [
    { label: '单选', key: 'gender', type: 'radio', defaultValue: 0,
      children: [{ label: '选项零', value: 0 }, { label: '选项一', value: 1 }] },
    { label: '多选', key: 'tags', type: 'select', defaultValue: ['ts'], props: { multiple: true },
      children: [{ label: 'Vue', value: 'vue' }, { label: 'TypeScript', value: 'ts' }] },
    { label: '开关', key: 'enabled', type: 'switch', defaultValue: 0,
      props: { activeValue: 1, inactiveValue: 0, activeText: '启用', inactiveText: '停用' } },
    { label: '域名', key: 'website', type: 'input', slots: { name: 'append', text: '.com' } },
    { type: 'divider', props: { tips: '日期与时间' } },
    { label: '日期范围', key: 'dates', type: 'date', props: { type: 'daterange', valueFormat: 'YYYY-MM-DD' } },
    { label: '时间', key: 'time', type: 'time', props: { valueFormat: 'HH:mm:ss' } },
    { label: '步进时间', key: 'stepTime', type: 'timeSelect', props: { start: '08:00', step: '00:30', end: '18:00' } },
    { label: '颜色', key: 'color', type: 'color', defaultValue: '#7254f3' },
  ],
}
```

</template>
</DemoBlock>

选择项保持 `{ label, value, props? }` 写法；多选数组、数字 0、开关的数字值均原样保存。可切换详情状态查看选项标签、开关文案与颜色预览。日期推荐使用 Element Plus 的 `valueFormat: 'YYYY-MM-DD'`，时间用 `HH:mm:ss`。

## 校验、临时字段和 loading

<DemoBlock>
<ClientOnly><FormAdvancedDemo variant="validation" /></ClientOnly>
<template #source>

```ts
const options: DzsFormOptions = {
  formItem: [
    { label: '手机号', key: 'user.contact.phone', type: 'input', rules: [
      { required: true, message: '请输入手机号', trigger: 'blur' },
      { pattern: /^1[3-9]\d{9}$/, message: '请输入 11 位手机号', trigger: 'blur' },
    ] },
    { label: '临时校验码', key: 'helper.code', type: 'input', isNull: true,
      rules: [{ required: true, message: '请输入校验码' }] },
  ],
}
```

```vue
<dzs-form v-model="value" :options="options"
  :loading-option="{ loading: busy, loadingText: '正在处理…' }"
  @submit="save" />
```

</template>
</DemoBlock>

支持原生同步/异步 validator。校验失败不会发出提交事件，界面按钮会显示提示；通过 ref 调用 `onSubmit()` 时会 reject，可读取 `code`、`msg`、`fields`。失败后修正可以立即重试；成功后才进入 `antiShakeTime` 冷却期。`isNull` 按真实嵌套路径排除字段，不会误删同级数据。

## 字段显隐与省市联动

<DemoBlock>
<ClientOnly><FormAdvancedDemo variant="linkage" /></ClientOnly>
<template #source>

```ts
const options = computed<DzsFormOptions>(() => ({
  formItem: [
    { label: '主体类型', key: 'kind', type: 'radio', children: [
      { label: '公司', value: 'company' }, { label: '个人', value: 'person' },
    ] },
    { label: '公司名称', key: 'company.name', type: 'input',
      isHidden: model => model.kind !== 'company', rules: [{ required: true, message: '请输入公司名称' }] },
    { label: '个人姓名', key: 'person.name', type: 'input',
      isHidden: model => model.kind !== 'person', rules: [{ required: true, message: '请输入姓名' }] },
    { label: '城市', key: 'address.city', type: 'select', children: currentCities.value },
  ],
}))
function change({ key }: DzsFormChange) {
  if (key === 'address.province') form.value?.setFieldValue('address.city', '')
}
```

</template>
</DemoBlock>

原来的 `computed(() => ({ formItem: ... }))` 布尔显隐配置同样可用。更换配置、选项、校验规则或调整窗口宽度不会清空已经输入的值。隐藏项不参与可见字段校验，隐藏 ID 仍保留；如需不提交，明确设置 `isNull: true`。

## 整项、自定义控件、字段前后及底部插槽

<DemoBlock>
<ClientOnly><FormAdvancedDemo variant="slots" /></ClientOnly>
<template #source>

```vue
<script setup lang="ts">
const fieldSlot = 'profile.level'
const options: DzsFormOptions = { formItem: [
  { label: '昵称', key: 'nickname', type: 'input' },
  { label: '等级', key: fieldSlot, props: { isSlot: true } },
  { key: 'summary', isSlot: true },
] }
</script>

<template>
  <dzs-form v-model="value" :options="options">
    <template #form-header>表单顶部内容</template>
    <template #nicknameBefore>字段前内容</template>
    <template #nicknameAfter>字段后内容</template>
    <template #[fieldSlot]="{ value, setValue }">
      <dzs-button @click="setValue(Number(value || 0) + 1)">等级 {{ value }}</dzs-button>
    </template>
    <template #summary="{ model }">自定义整项：{{ model }}</template>
    <template #footerBtn><dzs-button @click="extraAction">自定义按钮</dzs-button></template>
  </dzs-form>
</template>
```

</template>
</DemoBlock>

`item.isSlot` 替换整项（不创建 label 与校验项）；`item.props.isSlot` 替换控件（保留 label 和校验）。两种插槽分别用于替换整项和控件。字段插槽提供 `item/model/value/setValue`，多层 key 建议用动态插槽名；写值使用 `setValue`，可同步 v-model 和 `change` 事件。`${key}Label` 用于自定义标签。

## 图片、附件、富文本与 Markdown

<DemoBlock>
<ClientOnly><FormAdvancedDemo variant="media" /></ClientOnly>
<template #source>

```ts
const options: DzsFormOptions = { formItem: [
  { label: '图片', key: 'images', type: 'uploadImg', props: { autoUpload: false, limit: 3 } },
  { label: '附件', key: 'attachments', type: 'uploadFile', props: { autoUpload: false, isButton: true } },
  { label: '内容', key: 'content', type: 'markdown',
    isHidden: model => model.format !== 'markdown', props: { height: '300px' } },
  { label: '内容', key: 'content', type: 'editor',
    isHidden: model => model.format !== 'html', props: { height: 300 } },
] }
```

</template>
</DemoBlock>

复用已迁移的 `dzs-upload-img/file/editor/markdown`。点击加载按钮再挂载编辑器，避免文档中多个实例同时启动。示例不发送上传请求；实际业务可照原配置传 `action 或 uploadFun`。同 key 的不同编辑器通过显隐切换时共享当前内容，校验只使用可见项，不会被隐藏配置覆盖。

## 同结构表单复制粘贴

<DemoBlock>
<ClientOnly><FormAdvancedDemo variant="clipboard" /></ClientOnly>
<template #source>

```vue
<dzs-form v-model="left" :options="sameOptions" :show-footer="false" />
<dzs-form v-model="right" :options="sameOptions" :show-footer="false" />
```

```ts
// 也可以通过 ref 调用：
await sourceForm.value?.copyData()
await targetForm.value?.pasteData() // 会弹出覆盖确认框
```

</template>
</DemoBlock>

复制只包含可见且允许复制的字段。密码输入框（`type: 'password'`、`props.type: 'password'`、`showPassword` 以及标记为 `current-password` 或 `new-password` 的输入框）默认不参与复制或粘贴。验证码、令牌等敏感字段请显式设置 `copyable: false`，仍可正常提交。设置 `isNull: true` 同时排除复制和提交。

同一路径配置了多个控件时，任一控件禁止复制都会保护该字段，包括隐藏控件和数组下标的不同写法。粘贴保留目标表单的隐藏 ID 和受保护字段。确认期间副本已过期、被清除或改变时，本次粘贴取消。File 和 Blob 原始内容不会写入 JSON。

默认只在当前页面内存中保留一份副本，刷新后丢失，15 分钟过期。需要跨刷新粘贴时显式设置 `clipboard-storage="local"`，内容会以明文保存在同源 localStorage，关闭页面后过期数据会在下次读取时清除。需要复制 JSON 到系统剪贴板时单独开启 `copy-to-system-clipboard`。清除缓存和过期机制均不影响系统剪贴板。

## 接口回填、原生方法与重置基线

<DemoBlock>
<ClientOnly><FormAdvancedDemo variant="methods" /></ClientOnly>
<template #source>

```ts
const form = ref<DzsFormExpose>()
form.value?.setFormData({ id: 1002, user: { profile: { name: '接口回填姓名', age: 0 } } })
form.value?.setFieldValue('user.profile.name', '修改后的姓名')
await form.value?.clearForm() // 恢复本次接口回填值
const data = await form.value?.onSubmit()

// 挂载后可通过原生表单实例清除校验提示。
form.value?.getFormMethod()?.clearValidate()

// 局部补丁；不把补丁设为新的重置基线：
form.value?.setFormData({ user: { profile: { age: 20 } } }, { merge: true, resetBaseline: false })
```

</template>
</DemoBlock>

外部异步传入新记录、调用 `setFormData`，均会更新重置基线；正常 v-model 回传不会把每次输入变成新基线。`clearForm/onReset/onCancel`（编辑状态）恢复该基线并清理校验。普通空字段仍采用配置默认值。使用默认 `v-model` 同步表单数据。

## 支持的配置类型

`input`、`password`、`textarea`、`number`、`select`、`date`、`time`、`timeSelect`、`switch`、`checkbox`、`radio`、`color`、`uploadImg`、`uploadFile`、`editor`、`markdown`、`divider`。

`props` 会透传到对应 Element Plus 或 dzs-ui 控件；`children` 用于 select、radio、checkbox；`rules` 直接使用 Element Plus 表单规则。`isHidden` 可以是布尔值，也可以是根据当前 model 返回布尔值的函数；`isNull` 让字段继续显示和编辑，但从提交、复制数据中移除。

## Props

| 属性 | 说明 | 类型 | 默认值 | 可选值 |
| --- | --- | --- | --- | --- |
| options | 组件配置，详见上方示例 | `DzsFormOptions` | `{}` | — |
| model-value | 默认 v-model | `DzsFormData` | `undefined` | — |
| button-text | 自定义按钮文案 | `DzsFormButtonText` | `{}` | — |
| show-button | 显示默认按钮 | `boolean` | `true` | — |
| show-footer | 显示底部区域 | `boolean` | `true` | — |
| anti-shake-time | 提交防抖间隔，单位 ms | `number` | `1000` | — |
| loading-option | 加载配置 | `DzsFormLoading` | `{}` | — |
| gutter | 栅格间距，单位 px | `number` | `10` | — |
| is-scroll | 允许内部滚动 | `boolean` | `true` | — |
| height | 高度；数字按 px 处理 | `string \| number` | `'100%'` | — |
| button-flex | 按钮水平位置 | `'left' \| 'center' \| 'right'` | `'right'` | `'left' \| 'center' \| 'right'` |
| inline | 横向搜索模式 | `boolean` | `false` | — |
| status | 状态；details 表示详情 | `DzsFormStatus` | `'add'` | `'add' \| 'edit' \| 'details' \| 'normal'` |
| disabled | 禁用组件 | `boolean` | `undefined` | — |
| copy-and-paste | 显示复制粘贴工具 | `boolean` | `true` | — |
| clipboard-storage | 表单副本保存位置 | `string` | `'memory'` | `'memory'` 或 `'local'` |
| clipboard-ttl | 副本有效期，单位毫秒 | `number` | `900000` | 0 至 2147483647 |
| copy-to-system-clipboard | 同时写入系统剪贴板 | `boolean` | `false` | — |

`undefined` 表示未显式设置。模型未传时使用组件内部初始状态。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。

未传模型时由字段 defaultValue 初始化；默认按钮文案为提交、取消、搜索、重置、关闭。disabled 未传时跟随 options.formProps.disabled。

## Events

| 事件 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| update:modelValue | 同步对应 v-model | `data: DzsFormData` | `void` |
| submit | 过滤 `isNull` 后的嵌套提交对象 | `data: DzsFormData` | `void` |
| search | inline 搜索提交对象 | `data: DzsFormData` | `void` |
| reset | 当前表单对象 | `data: DzsFormData` | `void` |
| cancel | 当前表单对象 | `data: DzsFormData` | `void` |
| copy | 仅返回过滤后的可复制字段 | `data: DzsFormData` | `void` |
| paste | 返回粘贴完成后的表单数据 | `data: DzsFormData` | `void` |
| change | 内容或状态变化 | `change: DzsFormChange` | `void` |
| error | 发生错误 | `error: DzsFormFailure` | `void` |

## Slots

| 插槽 | 说明 | 作用域参数 | 内容返回 |
| --- | --- | --- | --- |
| `form-header` | 自定义 form-header 区域 | `{ model: DzsFormData, setValue: (path: string, value: unknown) => void }` | VNode 内容 |
| `button` | 自定义 button 区域 | `{ model: DzsFormData, submit: DzsFormExpose["onSubmit"], reset: DzsFormExpose["onReset"] }` | VNode 内容 |
| `default` | 默认内容 | `{ model: DzsFormData, setValue: (path: string, value: unknown) => void }` | VNode 内容 |
| `footerBtn` | 自定义 footerBtn 区域 | `{ model: DzsFormData, submit: DzsFormExpose["onSubmit"], cancel: DzsFormExpose["onCancel"] }` | VNode 内容 |
| `footer` | 自定义 footer 区域 | `{ model: DzsFormData, submit: DzsFormExpose["onSubmit"], cancel: DzsFormExpose["onCancel"] }` | VNode 内容 |
| `${key}` | 自定义 ${key} 区域 | `{ item: FormItemConfig, model: DzsFormData, value: unknown, setValue: (value: unknown) => void }` | VNode 内容 |
| `${key}Before` | 自定义 ${key}Before 区域 | `{ item: FormItemConfig, model: DzsFormData, value: unknown, setValue: (value: unknown) => void }` | VNode 内容 |
| `${key}After` | 自定义 ${key}After 区域 | `{ item: FormItemConfig, model: DzsFormData, value: unknown, setValue: (value: unknown) => void }` | VNode 内容 |
| `${key}Label` | 自定义 ${key}Label 区域 | `{ item: FormItemConfig, model: DzsFormData, value: unknown, setValue: (value: unknown) => void }` | VNode 内容 |

## 实例方法

| 方法 | 说明 | 参数（含类型） | 返回值 |
| --- | --- | --- | --- |
| `getFormMethod` | 获取原生 Element Plus 表单实例 | 无 | `DzsFormNative` |
| `getFormData` | 获取完整表单副本 | 无 | `T` |
| `getSubmitData` | 获取过滤 isNull 后的提交数据 | 无 | `T` |
| `getFieldValue` | 按多层路径获取字段 | `path: string` | `unknown` |
| `setFieldValue` | 按多层路径写入字段 | `path: string, value: unknown` | `void` |
| `setFormData` | 回填数据；merge 合并，resetBaseline 更新重置基线 | `data: DzsFormData, options?: { merge?: boolean; resetBaseline?: boolean }` | `void` |
| `onSubmit` | 校验并提交。校验期间编辑、切换记录、修改规则、重置或取消会使本次提交失效，Promise 以 `code: 499` 拒绝，不触发提交或搜索事件 | `event?: DzsFormSubmitEvent` | `Promise<T>` |
| `onCancel` | 取消或关闭并返回表单数据 | `sendEvent?: boolean, options?: { success?: (data: T) => void }` | `Promise<T>` |
| `onReset` | 恢复重置基线 | 无 | `Promise<DzsFormData>` |
| `clearForm` | 清空表单，返回是否成功 | `callback?: () => void` | `Promise<boolean>` |
| `openItem` | 展开搜索字段 | 无 | `void` |
| `retractItem` | 收起搜索字段 | 无 | `void` |
| `clearClipboard` | 立即清除当前页面的表单副本及本地缓存 | 无 | `void` |
| `copyData` | 复制表单，返回是否成功 | 无 | `Promise<boolean>` |
| `pasteData` | 粘贴表单，返回是否成功 | 无 | `Promise<boolean>` |

### 实例状态

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `formRef` | `Ref<FormInstance \| undefined>` | 实例状态；通过组件 ref 读取，模板 ref 会自动解包 |

