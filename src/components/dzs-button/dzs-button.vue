<template>
  <button
    ref="buttonRef"
    v-bind="$attrs"
    :disabled="disabled || loading"
    :type="nativeType"
    :aria-busy="loading || undefined"
    class="dzs-button"
    :class="[{
      [`dzs-button-${type}`]: type,
      'dzs-button-disabled': disabled,
      'dzs-button-loading': loading,
      'dzs-button-text': text,
      isplain: plain,
      isround: round,
      iscircle: circle,
      [className]: className,
    }, size && size !== 'default' ? `dzs-button-${size}` : '']"
    @click="onClick"
  >
    <span v-if="loading" class="dzs-button-spinner" aria-hidden="true" />
    <span v-else-if="$slots['icon-left'] || $slots.icon || icon" class="dzs-button-icon-left">
      <slot name="icon-left">
        <slot name="icon"><component :is="icon" v-if="icon" /></slot>
      </slot>
    </span>
    <span v-if="$slots.default || (loading && loadingText)" class="dzs-button-content">
      <template v-if="loading && loadingText">{{ loadingText }}</template>
      <slot v-else />
    </span>
    <span v-if="$slots['icon-right']" class="dzs-button-icon-right"><slot name="icon-right" /></span>
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { DzsButtonProps, DzsButtonExpose } from './types'

defineOptions({ name: 'DzsButton', inheritAttrs: false })
const props = withDefaults(defineProps<DzsButtonProps>(), {
  type: 'default', size: '', disabled: false, className: '',
  plain: false, round: false, circle: false, text: false, nativeType: 'button',
  loading: false, loadingText: '',
})
const emit = defineEmits<{ (event: 'click', value: MouseEvent): void }>()
const buttonRef = ref<HTMLButtonElement>()

function onClick(event: MouseEvent) {
  if (!props.disabled && !props.loading) emit('click', event)
}

defineExpose<DzsButtonExpose>({
  buttonRef,
  focus: () => buttonRef.value?.focus(),
  blur: () => buttonRef.value?.blur(),
})
</script>
