<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DzsFormExpose, DzsFormOptions } from '../../src'

const props = withDefaults(defineProps<{ variant?: 'basic' | 'inline' | 'details' | 'nested' }>(), { variant: 'basic' })
const form = ref<DzsFormExpose>()
const value = ref<Record<string, unknown>>(props.variant === 'nested' ? { user: { profile: { name: '张三' } }, address: { city: '杭州' } } : { name: 'dzs-ui' })
const status = ref('支持 model.user.profile.name 这种多层路径。')
const options = computed<DzsFormOptions>(() => ({
  formProps: { labelWidth: '100px' },
  formItem: props.variant === 'nested' ? [
    { label: '用户姓名', key: 'user.profile.name', type: 'input', rules: [{ required: true, message: '请输入姓名', trigger: 'blur' }] },
    { label: '所在城市', key: 'address.city', type: 'select', children: [{ label: '杭州', value: '杭州' }, { label: '上海', value: '上海' }] },
    { label: '年龄', key: 'user.profile.age', type: 'number', defaultValue: 18 },
  ] : props.variant === 'inline' ? [
    { label: '关键词', key: 'keyword', type: 'input', props: { clearable: true }, span: 8 },
    { label: '状态', key: 'status', type: 'select', children: [{ label: '全部', value: '' }, { label: '启用', value: 1 }, { label: '停用', value: 0 }], span: 8 },
    { label: '日期', key: 'date', type: 'date', props: { type: 'date', valueFormat: 'YYYY-MM-DD' }, span: 8 },
  ] : [
    { label: '名称', key: 'name', type: 'input', rules: [{ required: true, message: '请输入名称', trigger: 'blur' }] },
    { label: '数量', key: 'count', type: 'number', defaultValue: 1, props: { min: 0 } },
    { label: '是否启用', key: 'enabled', type: 'switch', defaultValue: true },
    { label: '备注', key: 'remark', type: 'textarea', props: { rows: 3 } },
  ],
}))
async function submit() {
  try { const data = await form.value?.onSubmit(); status.value = '提交数据：' + JSON.stringify(data) } catch (error) { status.value = error instanceof Error ? error.message : String(error) }
}
function reset() { void form.value?.onReset(); status.value = '已重置' }
</script>

<template>
  <div class="demo-box migration-demo">
    <dzs-form ref="form" v-model="value" :options="options" :inline="variant === 'inline'" :status="variant === 'details' ? 'details' : 'add'" :copy-and-paste="variant !== 'inline'" @on-submit="status = '提交事件：' + JSON.stringify($event)" @change="status = '字段 ' + $event.key + ' 已修改'">
      <template v-if="variant === 'basic'" #footerBtn><dzs-button @click="status = '自定义底部按钮'">自定义按钮</dzs-button></template>
    </dzs-form>
    <div class="demo-row">
      <dzs-button v-if="variant === 'nested'" type="primary" @click="submit">调用 onSubmit</dzs-button>
      <dzs-button v-if="variant === 'nested'" @click="reset">调用 onReset</dzs-button>
      <span class="demo-status" aria-live="polite">{{ status }}</span>
    </div>
    <pre class="migration-html">{{ JSON.stringify(value, null, 2) }}</pre>
  </div>
</template>
