<script setup lang="ts">
import { computed, ref } from 'vue'
import { DzsQrCode } from '../../src/components/dzs-qr-code'
import { createCalendarPayload, createEmailPayload, createGeoPayload, createSmsPayload, createVCardPayload } from '../../src/components/dzs-qr-code'
import type { DzsQrCodeOptions } from '../../src/components/dzs-qr-code'
import type { DzsUploadImage } from '../../src/components/dzs-upload-img'

type Mode = 'text' | 'wifi' | 'contact' | 'email' | 'phone' | 'sms' | 'geo' | 'calendar'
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
const content = computed(() => {
  if (mode.value === 'wifi') return ''
  if (mode.value === 'contact') return createVCardPayload(form.value)
  if (mode.value === 'email') return createEmailPayload(form.value.email, form.value.subject, form.value.body)
  if (mode.value === 'phone') return `tel:${form.value.phone}`
  if (mode.value === 'sms') return createSmsPayload(form.value.phone, form.value.body)
  if (mode.value === 'geo') return createGeoPayload(form.value.latitude, form.value.longitude, form.value.query)
  if (mode.value === 'calendar') return createCalendarPayload(form.value)
  return form.value.value
})
const option = computed<DzsQrCodeOptions>(() => ({ value: content.value, wifi: mode.value === 'wifi' ? {
  name: form.value.ssid, password: form.value.password, encryption: form.value.encryption, hidden: form.value.hidden,
} : undefined, size: Number(form.value.size), margin: Number(form.value.margin), fgColor: form.value.fgColor, bgColor: form.value.bgColor, logo: form.value.logo, logoWidth: 48, logoHeight: 48, errorCorrectionLevel: 'H' }))
function selectLogo(files: DzsUploadImage[]) {
  form.value.logo = files[0]?.url || ''
}
function editLogoAddress() {
  if (logoFiles.value.length) logoFiles.value = []
}
</script>

<template>
  <div class="qr-demo">
    <div class="qr-demo__shortcuts"><strong>快捷生成</strong><button v-for="item in modes" :key="item.value" type="button" :class="{ active: mode === item.value }" @click="mode = item.value">{{ item.label }}</button></div>
    <p v-if="mode === 'geo'" class="qr-demo__note">提示：geo 地图定位仅有部分手机和扫码应用支持。</p>
    <p v-if="mode === 'calendar'" class="qr-demo__note">提示：VEVENT 日历事件仅有部分手机和扫码应用支持。</p>
    <div class="qr-demo__layout">
      <form class="qr-demo__form" @submit.prevent>
        <label v-if="mode === 'text'">二维码内容<textarea v-model="form.value" rows="3" /></label>
        <template v-else-if="mode === 'wifi'"><label>WiFi 名称<input v-model="form.ssid" /></label><label>WiFi 密码<input v-model="form.password" /></label><label>加密方式<select v-model="form.encryption"><option value="WPA">WPA/WPA2</option><option value="WEP">WEP</option><option value="nopass">无密码</option></select></label><label class="check"><input v-model="form.hidden" type="checkbox" />隐藏网络</label></template>
        <template v-else-if="mode === 'contact'"><label>姓名<input v-model="form.name" /></label><label>电话<input v-model="form.phone" /></label><label>邮箱<input v-model="form.email" /></label><label>组织<input v-model="form.organization" /></label></template>
        <template v-else-if="mode === 'email'"><label>收件人<input v-model="form.email" /></label><label>主题<input v-model="form.subject" /></label><label>正文<textarea v-model="form.body" rows="2" /></label></template>
        <label v-else-if="mode === 'phone'">电话号码<input v-model="form.phone" /></label>
        <template v-else-if="mode === 'sms'"><label>电话号码<input v-model="form.phone" /></label><label>短信内容<textarea v-model="form.body" rows="2" /></label></template>
        <template v-else-if="mode === 'geo'"><label>纬度<input v-model="form.latitude" /></label><label>经度<input v-model="form.longitude" /></label><label>地点名称<input v-model="form.query" /></label></template>
        <template v-else><label>事件标题<input v-model="form.title" /></label><label>开始时间<input v-model="form.start" type="datetime-local" /></label><label>结束时间<input v-model="form.end" type="datetime-local" /></label><label>地点<input v-model="form.location" /></label><label>说明<textarea v-model="form.description" rows="2" /></label></template>
        <div class="qr-demo__settings"><label>尺寸<input v-model.number="form.size" type="number" min="100" max="600" /></label><label>边距<input v-model.number="form.margin" type="number" min="0" max="12" /></label><label>前景色<input v-model="form.fgColor" type="color" /></label><label>背景色<input v-model="form.bgColor" type="color" /></label><label class="qr-demo__logo">中间图标地址<input v-model="form.logo" placeholder="输入在线图片地址，或选择本地图片" @input="editLogoAddress" /><small>支持在线地址；本地图片会由上传组件转换为 blob URL</small></label><div class="qr-demo__logo-upload">上传本地图标<dzs-upload-img v-model="logoFiles" :auto-upload="false" :limit="1" img-width="64px" img-height="64px" @change="selectLogo" /></div></div>
      </form>
      <div class="qr-demo__preview"><dzs-qr-code :option="option" /><strong>{{ modes.find(item => item.value === mode)?.label }}</strong><details><summary>查看编码内容</summary><pre>{{ mode === 'wifi' ? `WIFI:T:${form.encryption};S:${form.ssid};P:${form.password};;` : content }}</pre></details></div>
    </div>
  </div>
</template>

<style scoped>
.qr-demo__shortcuts,.qr-demo__settings{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 20px}.qr-demo__shortcuts button{border:1px solid var(--el-border-color);border-radius:6px;background:var(--el-bg-color);padding:7px 11px;color:var(--el-text-color-regular);cursor:pointer}.qr-demo__shortcuts button.active{border-color:var(--el-color-primary);color:var(--el-color-primary)}.qr-demo__note{padding:9px 12px;border-radius:6px;background:var(--el-color-warning-light-9);color:var(--el-color-warning-dark-2)}.qr-demo__layout{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:24px;align-items:start}.qr-demo__form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.qr-demo__form>label{display:flex;flex-direction:column;gap:5px;color:var(--el-text-color-regular);font-size:13px}.qr-demo__form input,.qr-demo__form select,.qr-demo__form textarea{box-sizing:border-box;width:100%;min-height:34px;border:1px solid var(--el-border-color);border-radius:5px;padding:6px 8px;background:var(--el-bg-color);color:var(--el-text-color-primary)}.qr-demo__form input[type=color]{padding:3px}.qr-demo__form .check{flex-direction:row;align-items:center}.qr-demo__form .check input{width:auto;min-height:auto}.qr-demo__settings{grid-column:1/-1;margin:0}.qr-demo__settings label{display:grid;gap:4px;font-size:12px}.qr-demo__settings input{width:90px}.qr-demo__settings .qr-demo__logo{flex:1 1 100%;min-width:220px}.qr-demo__settings .qr-demo__logo input,.qr-demo__settings .qr-demo__logo-upload input{width:100%}.qr-demo__logo small{color:var(--el-text-color-secondary)}.qr-demo__preview{display:flex;flex-direction:column;align-items:center;gap:12px;padding:16px;border:1px solid var(--el-border-color-lighter);border-radius:8px}.qr-demo__preview pre{max-width:220px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:11px}@media(max-width:760px){.qr-demo__layout{grid-template-columns:1fr}.qr-demo__form{grid-template-columns:1fr}}
</style>
