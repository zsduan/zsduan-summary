<script setup lang="ts" generic="T extends string">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  modelValue?: T
  options: { value: T; label: string; description?: string; level?: number }[]
  disabled?: boolean
}>()
const emit = defineEmits<{ (event: 'update:modelValue', value: T): void }>()
const selected = computed(() => props.options.find((item) => item.value === props.modelValue))
</script>

<template>
  <el-dropdown
    class="dzs-multimodal-input__choice"
    trigger="click"
    placement="top-start"
    popper-class="dzs-multimodal-input__menu"
    :max-height="280"
    :disabled="disabled"
    @command="emit('update:modelValue', $event)"
  >
    <button
      type="button"
      class="dzs-multimodal-input__select"
      :disabled="disabled"
      :title="title"
      :aria-label="title + '，' + selected?.label"
    >
      <span v-if="selected?.level" class="dzs-multimodal-input__meter" aria-hidden="true">
        <span v-for="i in 4" :key="i" :class="{ 'is-lit': i <= selected.level }" />
      </span>
      <svg v-else viewBox="0 0 20 20" aria-hidden="true">
        <path d="m10 2 8 4-8 4-8-4zM2 10l8 4 8-4M2 14l8 4 8-4" />
      </svg>
      <span class="dzs-multimodal-input__label">{{ selected?.label }}</span>
      <svg class="dzs-multimodal-input__caret" viewBox="0 0 16 16" aria-hidden="true">
        <path d="m4 6 4 4 4-4" />
      </svg>
    </button>
    <template #dropdown>
      <el-dropdown-menu>
        <li class="dzs-multimodal-input__heading" role="presentation">{{ title }}</li>
        <el-dropdown-item
          v-for="item in options"
          :key="item.value"
          :command="item.value"
          :aria-current="item.value === modelValue"
          :disabled="disabled"
        >
          <span v-if="item.level" class="dzs-multimodal-input__meter" aria-hidden="true">
            <span v-for="i in 4" :key="i" :class="{ 'is-lit': i <= item.level }" />
          </span>
          <span class="dzs-multimodal-input__option">
            {{ item.label }}
            <small v-if="item.description">{{ item.description }}</small>
          </span>
          <svg v-if="item.value === modelValue" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m2.5 8 3.5 3.5 7.5-7.5" />
          </svg>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>
