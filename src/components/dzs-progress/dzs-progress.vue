<template>
  <div
    class="dzs-progress"
    :class="[
      'dzs-progress--' + type,
      status && 'is-' + status,
      { 'is-indeterminate': indeterminate, 'is-striped': striped || stripedFlow, 'is-flowing': stripedFlow },
    ]"
    :style="{ '--dzs-progress-color': barColor, '--dzs-progress-duration': duration + 's' }"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="indeterminate ? undefined : value"
  >
    <div v-if="type === 'line'" class="dzs-progress__track" :style="{ height: strokeWidth + 'px' }">
      <div class="dzs-progress__bar" :style="{ width: fill + '%' }">
        <span v-if="showText && textInside" class="dzs-progress__inside">
          <slot :percentage="value">{{ text }}</slot>
        </span>
      </div>
    </div>
    <svg v-else :width="width" :height="width" :viewBox="`0 0 ${width} ${width}`" aria-hidden="true">
      <g
        :transform="`rotate(${type === 'dashboard' ? 135 : -90} ${center} ${center})`"
        fill="none"
        :stroke-width="strokeWidth"
        :stroke-linecap="strokeLinecap"
      >
        <circle
          class="dzs-progress__trail"
          :cx="center"
          :cy="center"
          :r="radius"
          pathLength="100"
          :stroke-dasharray="`${arc} 100`"
        />
        <circle
          class="dzs-progress__arc"
          :cx="center"
          :cy="center"
          :r="radius"
          pathLength="100"
          :stroke-dasharray="`${(arc * fill) / 100} 100`"
          :opacity="fill ? 1 : 0"
        />
      </g>
    </svg>
    <span
      v-if="showText && !(type === 'line' && textInside)"
      class="dzs-progress__text"
      :style="{ fontSize: (type === 'line' ? 12 + strokeWidth * 0.4 : width / 9 + 2) + 'px' }"
    >
      <slot :percentage="value">
        <svg
          v-if="status && !format"
          class="dzs-progress__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <circle v-if="type === 'line' || status === 'warning'" cx="12" cy="12" r="10" />
          <path v-if="status === 'success'" d="m7 12 3 3 7-7" />
          <path v-else-if="status === 'exception'" d="m8 8 8 8m0-8-8 8" />
          <path v-else d="M12 7v6m0 4v-.2" />
        </svg>
        <template v-else>{{ text }}</template>
      </slot>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DzsProgressProps } from './types'

defineOptions({ name: 'DzsProgress' })
const props = withDefaults(defineProps<DzsProgressProps>(), {
  percentage: 0,
  type: 'line',
  strokeWidth: 6,
  duration: 3,
  color: '',
  width: 126,
  showText: true,
  strokeLinecap: 'round',
})
defineSlots<{ default?(scope: { percentage: number }): unknown }>()

const value = computed(() => Math.min(100, Math.max(0, props.percentage || 0)))
const fill = computed(() => (props.indeterminate && !value.value ? 30 : value.value))
const text = computed(() => (props.format ? props.format(value.value) : value.value + '%'))
const center = computed(() => props.width / 2)
const radius = computed(() => Math.max(0, (props.width - props.strokeWidth) / 2))
// pathLength 归一到 100，仪表盘只使用圆周的 3/4。
const arc = computed(() => (props.type === 'dashboard' ? 75 : 100))
const stops = computed(() => {
  const { color } = props
  if (!Array.isArray(color)) return []
  return color
    .map((entry, index) =>
      typeof entry === 'string' ? { color: entry, percentage: ((index + 1) * 100) / color.length } : entry,
    )
    .sort((a, b) => a.percentage - b.percentage)
})
const barColor = computed(() => {
  const { color } = props
  if (typeof color === 'function') return color(value.value)
  if (typeof color === 'string') return color || undefined
  return (stops.value.find((stop) => value.value < stop.percentage) ?? stops.value.at(-1))?.color
})
</script>
