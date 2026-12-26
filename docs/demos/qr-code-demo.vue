<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { DzsQrCode } from '../../src/components/dzs-qr-code'
import { DzsForm } from '../../src/components/dzs-form'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsUploadImg } from '../../src/components/dzs-upload-img'
import type { DzsFormOptions, FormItemConfig } from '../../src/components/dzs-form'
import { createCalendarPayload, createGeoPayload } from '../../src/components/dzs-qr-code'
import { resolveQrCodeContent } from '../../src/components/dzs-qr-code/payload'
import type { DzsQrCodeOptions } from '../../src/components/dzs-qr-code'
import type { DzsUploadImage } from '../../src/components/dzs-upload-img'

type Mode = 'text' | 'wifi' | 'contact' | 'email' | 'phone' | 'sms' | 'geo' | 'calendar'
const emit = defineEmits<{ (event: 'update:source', source: string): void }>()
const modes: Array<{ value: Mode; label: string }> = [
  { value: 'text', label: '自定义内容' }, { value: 'wifi', label: '连接 WiFi' }, { value: 'contact', label: '名片' },
  { value: 'email', label: '发邮件' }, { value: 'phone', label: '打电话' }, { value: 'sms', label: '发短信' },
  { value: 'geo', label: '地图定位' }, { value: 'calendar', label: '日历事件' },
]
const mode = ref<Mode>('text')
const logoFiles = ref<DzsUploadImage[]>([])
const form = ref({ value: 'https://anran233.com', ssid: 'Office WiFi', password: 'example123', encryption: 'WPA', hidden: false,
  name: '张三', phone: '13800000000', email: 'user@example.com', organization: 'dzs-ui', subject: '你好', body: '你好',
  latitude: '31.2304', longitude: '121.4737', query: '上海', title: '项目讨论', start: '2026-12-25T10:00:00', end: '2026-12-25T11:00:00', location: '上海', description: '会议说明', logo: '',
  size: 220, margin: 2, fgColor: '#000000', bgColor: '#ffffff' })
const options = computed<DzsFormOptions>(() => {
  const fields: Record<Mode, FormItemConfig[]> = {
    text: [{ label: '二维码内容', key: 'value', type: 'textarea', span: 24, props: { rows: 3 } }],
    wifi: [
      { label: 'WiFi 名称', key: 'ssid' },
      { label: 'WiFi 密码', key: 'password', props: { showPassword: true } },
      { label: '加密方式', key: 'encryption', type: 'select', children: [{ label: 'WPA/WPA2', value: 'WPA' }, { label: 'WEP', value: 'WEP' }, { label: '无密码', value: 'nopass' }] },
      { label: '隐藏网络', key: 'hidden', type: 'switch' },
    ],
    contact: [{ label: '姓名', key: 'name' }, { label: '电话', key: 'phone' }, { label: '邮箱', key: 'email' }, { label: '组织', key: 'organization' }],
    email: [{ label: '收件人', key: 'email' }, { label: '主题', key: 'subject' }, { label: '正文', key: 'body', type: 'textarea', span: 24, props: { rows: 2 } }],
    phone: [{ label: '电话号码', key: 'phone', span: 24 }],
    sms: [{ label: '电话号码', key: 'phone', span: 24 }, { label: '短信内容', key: 'body', type: 'textarea', span: 24, props: { rows: 2 } }],
    geo: [{ label: '纬度', key: 'latitude' }, { label: '经度', key: 'longitude' }, { label: '地点名称', key: 'query', span: 24 }],
    calendar: [
      { label: '事件标题', key: 'title', span: 24 },
      { label: '开始时间', key: 'start', type: 'date', props: { type: 'datetime', valueFormat: 'YYYY-MM-DDTHH:mm:ss' } },
      { label: '结束时间', key: 'end', type: 'date', props: { type: 'datetime', valueFormat: 'YYYY-MM-DDTHH:mm:ss' } },
      { label: '地点', key: 'location', span: 24 },
      { label: '说明', key: 'description', type: 'textarea', span: 24, props: { rows: 2 } },
    ],
  }
  const settings: FormItemConfig[] = [
      { label: '尺寸', key: 'size', type: 'number', span: 12, colProps: { xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }, props: { min: 100, max: 600 } },
      { label: '边距', key: 'margin', type: 'number', span: 12, colProps: { xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }, props: { min: 0, max: 12 } },
      { label: '前景色', key: 'fgColor', type: 'color', span: 12, colProps: { xs: 12, sm: 12, md: 12, lg: 12, xl: 12 } },
      { label: '背景色', key: 'bgColor', type: 'color', span: 12, colProps: { xs: 12, sm: 12, md: 12, lg: 12, xl: 12 } },
      { label: '中间图标地址', key: 'logo', span: 24, props: { placeholder: '输入在线图片地址，或选择本地图片', tips: '支持在线地址；本地图标由上传组件转换为 blob URL' } },
      { label: '上传本地图标', key: 'logoUpload', span: 24, props: { isSlot: true } },
  ]
  return {
    formProps: { labelPosition: 'top' },
    formItem: [...fields[mode.value], ...settings].map(item => ({ span: 12, ...item })),
  }
})
const option = computed<DzsQrCodeOptions>(() => {
  const data = form.value
  let payload: DzsQrCodeOptions
  if (mode.value === 'wifi') payload = { wifi: { name: data.ssid, password: data.password, encryption: data.encryption, hidden: data.hidden } }
  else if (mode.value === 'contact') payload = { vcard: { name: data.name, phone: data.phone, email: data.email, organization: data.organization } }
  else if (mode.value === 'phone') payload = { tel: data.phone }
  else if (mode.value === 'email') payload = { email: { email: data.email, subject: data.subject, body: data.body } }
  else if (mode.value === 'sms') payload = { sms: { phone: data.phone, body: data.body } }
  else if (mode.value === 'geo') payload = { value: createGeoPayload(data.latitude, data.longitude, data.query) }
  else if (mode.value === 'calendar') payload = { value: createCalendarPayload(data) }
  else payload = { value: data.value }
  return { ...payload, size: Number(data.size), margin: Number(data.margin), fgColor: data.fgColor, bgColor: data.bgColor, logo: data.logo, logoWidth: 48, logoHeight: 48, errorCorrectionLevel: 'H' }
})
const content = computed(() => resolveQrCodeContent(option.value))
const source = computed(() => {
  const current = { ...option.value }
  const label = modes.find(item => item.value === mode.value)?.label
  return [
    '<script setup lang="ts">',
    "import { DzsQrCode } from 'dzs-ui/dzs-qr-code'",
    "import 'dzs-ui/theme-chalk/dzs-qr-code.css'",
    '',
    `// ${label}：与上方当前配置一致`,
    ...(current.logo?.startsWith('blob:') ? ['// 本地图标为当前页面临时地址，业务中请使用 URL.createObjectURL(file) 生成。'] : []),
    `const option = ${JSON.stringify(current, null, 2).replace(/<\/script/gi, '<\\/script')}`,
    '</' + 'script>',
    '',
    '<template>',
    '  <dzs-qr-code :option="option" />',
    '</template>',
  ].join('\n')
})
watch(source, value => emit('update:source', value), { immediate: true })
function selectLogo(files: DzsUploadImage[]) {
  form.value.logo = files[0]?.url || ''
}
function onFormChange(change: { key: string; value: unknown }) {
  if (change.key === 'logo' && logoFiles.value.length) logoFiles.value = []
}
</script>

<template>
  <div class="qr-demo vp-raw">
    <div class="qr-demo__shortcuts">
      <strong>快捷生成</strong>
      <dzs-button v-for="item in modes" :key="item.value" :type="mode === item.value ? 'primary' : 'default'" :plain="mode !== item.value" @click="mode = item.value">{{ item.label }}</dzs-button>
    </div>
    <p v-if="mode === 'geo'" class="qr-demo__note">提示：geo 地图定位仅有部分手机和扫码应用支持。</p>
    <p v-if="mode === 'calendar'" class="qr-demo__note">提示：VEVENT 日历事件仅有部分手机和扫码应用支持。</p>
    <div class="qr-demo__layout">
      <dzs-form v-model="form" :options="options" :show-button="false" :show-footer="false" :copy-and-paste="false" :is-scroll="false" @change="onFormChange">
        <template #logoUpload>
          <dzs-upload-img v-model="logoFiles" :auto-upload="false" :limit="1" img-width="64px" img-height="64px" @change="selectLogo" />
        </template>
      </dzs-form>
      <div class="qr-demo__preview">
        <dzs-qr-code :option="option" />
        <strong>{{ modes.find(item => item.value === mode)?.label }}</strong>
        <details><summary>查看编码内容</summary><pre>{{ content }}</pre></details>
      </div>
    </div>
  </div>
</template>

<style scoped>
.qr-demo__shortcuts { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 20px; }
.qr-demo__shortcuts strong { margin-right: 4px; }
.qr-demo__note { padding: 9px 12px; border-radius: 6px; background: var(--el-color-warning-light-9); color: var(--el-color-warning-dark-2); }
.qr-demo__layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(260px, 1fr); gap: 24px; align-items: start; }
.qr-demo__preview { display: flex; flex-direction: column; align-items: center; gap: 12px; min-width: 0; padding: 16px; border: 1px solid var(--el-border-color-lighter); border-radius: 8px; }
.qr-demo__preview :deep(.dzs-qr-code) { max-width: 100%; }
.qr-demo__preview details { max-width: 100%; }
.qr-demo__preview pre { max-width: 100%; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 11px; }
@media (max-width: 960px) { .qr-demo__layout { grid-template-columns: 1fr; } }
</style>
