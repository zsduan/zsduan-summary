<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DzsFormData, DzsFormExpose, DzsFormOptions, DzsFormStatus, FormItemConfig } from '../../src'

const props = defineProps<{ variant: 'types' | 'slots' | 'linkage' | 'media' | 'clipboard' | 'methods' | 'validation' }>()
const form = ref<DzsFormExpose>()
const state = ref<DzsFormStatus>('add')
const busy = ref(false)
const mediaReady = ref(false)
const message = ref('修改字段后可查看数据；所有上传示例都只在本地处理。')
const submitted = ref('')
const value = ref<DzsFormData>(props.variant === 'types' ? { gender: 0, hobbies: ['vue'], tags: ['ts'], enabled: 0, color: '#7254f3' }
  : props.variant === 'linkage' ? { kind: 'company', address: { province: 'zj', city: 'hz' } }
  : props.variant === 'methods' ? { id: 10, user: { profile: { name: '初始姓名', age: 18 }, note: '未配置字段也保留' } }
  : props.variant === 'media' ? { format: 'markdown', content: '# 本地 Markdown\n\n上传和编辑器均使用组件库现有组件。' }
  : props.variant === 'slots' ? { nickname: '插槽示例', profile: { level: 1 } } : {})
const copiedLeft = ref<DzsFormData>({ id: 101, profile: { name: '来源表单', age: 0 }, enabled: false })
const copiedRight = ref<DzsFormData>({ id: 202, profile: { name: '目标表单', age: 25 }, enabled: true })
const clipboardOptions: DzsFormOptions = { formProps: { labelWidth: '80px' }, formItem: [
  { key: 'id', label: 'ID', isHidden: true },
  { key: 'profile.name', label: '姓名', type: 'input' },
  { key: 'profile.age', label: '年龄', type: 'number' },
  { key: 'enabled', label: '启用', type: 'switch' },
] }
const cityOptions: Record<string, Array<{ label: string; value: string }>> = {
  zj: [{ label: '杭州', value: 'hz' }, { label: '宁波', value: 'nb' }], js: [{ label: '南京', value: 'nj' }, { label: '苏州', value: 'sz' }],
}
const fieldSlot = 'profile.level'
const options = computed<DzsFormOptions>(() => {
  let fields: FormItemConfig[] = []
  if (props.variant === 'types') fields = [
    { label: '单选数字 0', key: 'gender', type: 'radio', span: 12, children: [{ label: '选项零', value: 0 }, { label: '选项一', value: 1 }] },
    { label: '数字开关', key: 'enabled', type: 'switch', span: 12, props: { activeValue: 1, inactiveValue: 0, activeText: '启用', inactiveText: '停用' } },
    { label: '多选框', key: 'hobbies', type: 'checkbox', children: [{ label: 'Vue', value: 'vue' }, { label: 'TypeScript', value: 'ts' }, { label: '禁用项', value: 'disabled', disabled: true }] },
    { label: '多选下拉', key: 'tags', type: 'select', props: { multiple: true, clearable: true }, children: [{ label: 'Vue', value: 'vue' }, { label: 'TypeScript', value: 'ts' }] },
    { label: '域名后缀', key: 'website', type: 'input', slots: { name: 'append', text: '.com' }, props: { tips: '沿用原 slots.name / slots.text 配置。' } },
    { type: 'divider', props: { tips: '日期、时间与颜色' } },
    { label: '日期范围', key: 'dates', type: 'date', props: { type: 'daterange', valueFormat: 'YYYY-MM-DD', rangeSeparator: '至', startPlaceholder: '开始日期', endPlaceholder: '结束日期' } },
    { label: '时间', key: 'time', type: 'time', span: 12, props: { valueFormat: 'HH:mm:ss' } },
    { label: '步进时间', key: 'stepTime', type: 'timeSelect', span: 12, props: { start: '08:00', step: '00:30', end: '18:00' } },
    { label: '颜色', key: 'color', type: 'color' },
  ]
  if (props.variant === 'slots') fields = [
    { label: '昵称', key: 'nickname', type: 'input' },
    { label: '自定义等级', key: fieldSlot, props: { isSlot: true }, rules: [{ required: true, message: '请设置等级' }] },
    { key: 'summary', isSlot: true },
  ]
  if (props.variant === 'linkage') fields = [
    { label: '主体类型', key: 'kind', type: 'radio', children: [{ label: '公司', value: 'company' }, { label: '个人', value: 'person' }] },
    { label: '公司名称', key: 'company.name', type: 'input', isHidden: model => model.kind !== 'company', rules: [{ required: true, message: '请输入公司名称' }] },
    { label: '个人姓名', key: 'person.name', type: 'input', isHidden: model => model.kind !== 'person', rules: [{ required: true, message: '请输入个人姓名' }] },
    { label: '省份', key: 'address.province', type: 'select', span: 12, children: [{ label: '浙江', value: 'zj' }, { label: '江苏', value: 'js' }] },
    { label: '城市', key: 'address.city', type: 'select', span: 12, children: cityOptions[String((value.value.address as DzsFormData | undefined)?.province || '')] || [] },
  ]
  if (props.variant === 'media') fields = [
    { label: '图片', key: 'images', type: 'uploadImg', props: { autoUpload: false, limit: 3 } },
    { label: '文件', key: 'attachments', type: 'uploadFile', props: { autoUpload: false, limit: 3, isButton: true } },
    { label: '编辑模式', key: 'format', type: 'radio', children: [{ label: 'Markdown', value: 'markdown' }, { label: '富文本', value: 'html' }] },
    { label: '内容', key: 'content', type: 'markdown', isHidden: model => model.format !== 'markdown', props: { height: '300px' }, rules: [{ required: true, message: '请输入内容' }] },
    { label: '内容', key: 'content', type: 'editor', isHidden: model => model.format !== 'html', props: { height: 300 }, rules: [{ required: true, message: '请输入内容' }] },
  ]
  if (props.variant === 'methods') fields = [
    { label: 'ID', key: 'id', isHidden: true },
    { label: '三级姓名', key: 'user.profile.name', type: 'input', rules: [{ required: true, message: '请输入姓名' }] },
    { label: '年龄', key: 'user.profile.age', type: 'number', defaultValue: 18 },
  ]
  if (props.variant === 'validation') fields = [
    { label: '手机号', key: 'user.contact.phone', type: 'input', rules: [{ required: true, message: '请输入手机号', trigger: 'blur' }, { pattern: /^1[3-9]\d{9}$/, message: '请输入 11 位手机号', trigger: 'blur' }] },
    { label: '口令', key: 'password', type: 'input', props: { showPassword: true, type: 'password' }, rules: [{ required: true, message: '请输入口令' }, { min: 6, message: '至少 6 位', trigger: 'blur' }] },
    { label: '确认口令', key: 'confirmPassword', type: 'input', props: { type: 'password' }, rules: [{ validator: (_rule, input, callback) => input === value.value.password && input ? callback() : callback(new Error('两次输入不一致')), trigger: 'blur' }] },
    { label: '临时校验码', key: 'helper.code', type: 'input', isNull: true, props: { tips: '仍参与校验，但 isNull=true，提交时排除此多层字段。' }, rules: [{ required: true, message: '请输入任意校验码' }] },
  ]
  return { formProps: { labelWidth: '110px' }, formItem: fields }
})
function changed(change: { key: string; value: unknown }) {
  message.value = `修改 ${change.key}：${JSON.stringify(change.value)}`
  if (props.variant === 'linkage' && change.key === 'address.province') form.value?.setFieldValue('address.city', '')
}
async function submit() {
  try { submitted.value = JSON.stringify(await form.value?.onSubmit(), null, 2) } catch (cause) { message.value = cause instanceof Error ? cause.message : String(cause) }
}
function fill() {
  form.value?.setFormData({ id: 1002, user: { profile: { name: '接口回填姓名', age: 0 }, note: '该字段不在配置中，仍会保留' } })
  message.value = '已回填新记录；点击修改后再重置，会恢复这条记录。'
}
</script>

<template>
  <div class="demo-box migration-demo">
    <template v-if="variant === 'clipboard'">
      <p>先复制左侧，再粘贴到右侧。姓名、年龄 0、开关 false 会同步；两侧隐藏 ID 分别保留 101 / 202。</p>
      <div class="form-demo-grid">
        <div><strong>来源表单</strong><dzs-form v-model="copiedLeft" :options="clipboardOptions" :show-footer="false" /><pre>{{ JSON.stringify(copiedLeft, null, 2) }}</pre></div>
        <div><strong>目标表单</strong><dzs-form v-model="copiedRight" :options="clipboardOptions" :show-footer="false" /><pre>{{ JSON.stringify(copiedRight, null, 2) }}</pre></div>
      </div>
    </template>
    <template v-else>
      <div v-if="variant === 'types' || variant === 'media'" class="demo-row"><dzs-button @click="state = state === 'details' ? 'edit' : 'details'">{{ state === 'details' ? '切回编辑' : '切换详情' }}</dzs-button></div>
      <div v-if="variant === 'methods'" class="demo-row">
        <dzs-button type="primary" @click="fill">回填新记录</dzs-button>
        <dzs-button @click="form?.setFieldValue('user.profile.name', '通过 ref 修改')">修改三级字段</dzs-button>
        <dzs-button @click="form?.clearForm()">恢复回填数据</dzs-button>
        <dzs-button @click="submit">调用 onSubmit</dzs-button>
      </div>
      <label v-if="variant === 'validation'" class="demo-row"><input v-model="busy" type="checkbox" />显示 loading 遮罩</label>
      <dzs-button v-if="variant === 'media' && !mediaReady" @click="mediaReady = true">加载上传与编辑示例</dzs-button>
      <dzs-form v-if="variant !== 'media' || mediaReady" ref="form" v-model:value="value" :status="state" :options="options" :copy-and-paste="false" :loading-option="{ loading: busy, loadingText: '正在处理…' }"
        @change="changed" @on-submit="submitted = JSON.stringify($event, null, 2)">
        <template v-if="variant === 'slots'" #form-header><p>form-header：以下表单项支持前后插槽与完整替换。</p></template>
        <template v-if="variant === 'slots'" #nicknameBefore><span>前置内容</span></template>
        <template v-if="variant === 'slots'" #nicknameAfter><small>After：仍保留原输入框</small></template>
        <template v-if="variant === 'slots'" #[fieldSlot]="scope"><dzs-button @click="scope.setValue(Number(scope.value || 0) + 1)">当前等级 {{ scope.value }}，点击 +1</dzs-button></template>
        <template v-if="variant === 'slots'" #summary="scope"><p>整项插槽，无默认 label：{{ JSON.stringify(scope.model) }}</p></template>
        <template v-if="variant === 'slots'" #footerBtn><dzs-button plain @click="message = '自定义 footerBtn'">自定义底部按钮</dzs-button></template>
      </dzs-form>
      <div class="demo-status" aria-live="polite">{{ message }}</div>
      <details class="form-demo-result"><summary>查看实时数据</summary><pre>{{ JSON.stringify(value, null, 2) }}</pre></details>
      <pre v-if="submitted" class="form-demo-submit">提交结果：{{ submitted }}</pre>
    </template>
  </div>
</template>
