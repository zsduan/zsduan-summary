<template>
  <div v-if="visible" class="dzs-notice-bar" :class="[`is-${type}`, { 'is-eline': isEline }]" :style="barStyle" role="status">
    <div v-if="showIcon || $slots['left-icon']" class="dzs-notice-bar__left left-icon">
      <slot name="left-icon"><img v-if="imgSrc" class="dzs-notice-bar__image img" :src="imgSrc" alt="" /><span v-else-if="icon" class="dzs-notice-bar__icon icon" aria-hidden="true">{{ iconText(icon) }}</span></slot>
    </div>
    <div class="dzs-notice-bar__content content-box" :class="{ 'is-clickable': $attrs.onNoticeClick || $attrs['onNotice-click'] }" @click="contentClick">
      <slot />
      <div v-if="text" class="dzs-notice-bar__track" :class="{ 'is-moving': isMove && !isEline }" :style="{ animationDuration: duration }"><span class="dzs-notice-bar__text" :class="{ 'eline-text': isEline }">{{ text }}</span></div>
    </div>
    <button v-if="showCloseIcon || $slots['right-icon']" type="button" class="dzs-notice-bar__right right-icon" aria-label="关闭通知" @click="close">
      <slot name="right-icon"><img v-if="closeImgSrc" class="dzs-notice-bar__image img" :src="closeImgSrc" alt="" /><span v-else-if="closeIcon" class="dzs-notice-bar__icon icon" aria-hidden="true">×</span></slot>
    </button>
  </div>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { DzsNoticeBarExpose, DzsNoticeBarProps } from './types'
defineOptions({ name: 'DzsNoticeBar', inheritAttrs: false })
const props = withDefaults(defineProps<DzsNoticeBarProps>(), { modelValue: undefined, icon: 'el-icon-bell', imgSrc: '', closeIcon: 'el-icon-close', closeImgSrc: '', text: '我是一段提示文字', speed: 5, isMove: false, isEline: false, showIcon: true, showCloseIcon: true, color: '#409eff', backgroundColor: 'rgba(64, 158, 255, 0.12)', type: 'info' })
const emit = defineEmits<{ (event: 'update:modelValue', visible: boolean): void; (event: 'close' | 'noticeClick'): void }>()
const visible = ref(props.modelValue ?? true)
watch(() => props.modelValue, value => { if (value !== undefined) visible.value = value })
const duration = computed(() => typeof props.speed === 'number' ? `${Math.max(0.1, props.speed)}s` : props.speed || '5s')
const barStyle = computed(() => ({ '--el-notice-bar-color': props.color, '--el-notice-bar-background': props.backgroundColor, '--el-notice-bar-duration': duration.value }))
function iconText(icon: string) { return icon.replace(/^el-icon-/, '').slice(0, 1).toUpperCase() }
function close() { visible.value = false; emit('update:modelValue', false); emit('close') }
function open() { visible.value = true; emit('update:modelValue', true) }
function contentClick() { emit('noticeClick') }
defineExpose<DzsNoticeBarExpose>({ closeNoticeBar: close, open })
</script>
