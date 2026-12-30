<script setup lang="ts">
defineProps<{ slug: string; directive: boolean }>()

const icons: Record<string, string> = {
  debounce: 'M9 2h6m-3 0v3m6 2 2-2M12 9v5l3 2M12 5a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z',
  throttle: 'M3 3l17 8-7 2-2 7ZM14 14l6 6M11 3l1-2m5 6 3-2M4 11l-2 1',
  'deep-clone': 'M9 8h10q2 0 2 2v9q0 2-2 2H9q-2 0-2-2v-9q0-2 2-2ZM3 15V5q0-2 2-2h10',
  color: 'M12 3a9 9 0 1 0 0 18c5 0-2-6 4-6 8 0 6-12-4-12ZM7 10h.5m3-3h.5m4 1h.5M7 14h.5',
  'binary-tree': 'M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4m-6 4v-4h12v4',
  'format-html-images': 'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
  watermark: 'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',
  'user-agent': 'M12 16H3V4h17v4M8 16v4m-3 0h6m4-9h6v10h-6zm3 7v.2',
  notification: 'M12 4a6 6 0 0 1 6 6q0 4 2 7H4q2-3 2-7a6 6 0 0 1 6-6ZM12 2v2m-2 16q2 2 4 0',
  guid: 'M4 9a8 8 0 0 1 16 1M3 13v2m5 5q2-4 2-9a2 2 0 0 1 4 0q0 7-1 10M5 18q1-3 1-7a6 6 0 0 1 12 0v4m0 3v1',
  excel: 'M4 3h11l5 5v13H4zM15 3v5h5M4 11h16M4 16h16M10 11v10',
  signalr: 'M12 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4ZM8 7q-5 5 0 10m8-10q5 5 0 10M5 4q-8 8 0 16M19 4q8 8 0 16',
  'file-slice': 'M5 9V3h9l5 5v1M14 3v5h5M5 15v6h14v-6M3 12h3m4 0h4m4 0h3',
  crypto: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
  copy: 'M8 5H5v16h14V5h-3M9 3h6v4H9zM9 12h6m-6 4h4',
  'animate-number': 'M4 20v-5m5 5V10m6 10v-8m5 8V7M3 10l6-6 6 3 5-5',
  'group-sort': 'M6 3v18m-4-4 4 4 4-4M12 5h9m-9 5h7m-7 5h5m-5 5h3',
  search: 'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14Zm5 12 6 6',
  'format-time': 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Zm0 4v5l4 2',
  calendar: 'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 14h.5m3.5 0h.5m3.5 0h.5M8 17h.5m3.5 0h.5',
  request: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM3 12h18M12 3q-8 9 0 18 8-9 0-18Z',
  'auto-expand': 'M4 3h16M4 21h16M12 6v12m-4-8 4-4 4 4m-8 4 4 4 4-4',
  focus: 'M8 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3M9 7h6m-3 0v10m-3 0h6',
  'phone-format': 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM9 5h6M8 12h1m2 0h2m2 0h1M11 19h2',
  'prevent-re-click': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM9 9v6m6-6v6',
  draggable: 'M12 2v20M9 5l3-3 3 3M9 19l3 3 3-3M2 12h20M5 9l-3 3 3 3m14-6 3 3-3 3',
  resize: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M3 21l7-7m4-4 7-7',
  highlight: 'M3 21h18M5 16l2-4L17 2l5 5-10 10-4 2zM8 11l5 5M5 16l-2 3h5',
  version: 'M6 3v13m0 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5Zm2.5 2.5Q18 18 18 9m0 0a3 3 0 1 0 0-6 3 3 0 1 0 0 6Z',
  longpress: 'M9 15V5a2 2 0 0 1 4 0v7-3q3-1 3 2v1-2q3-1 3 2v1q3-1 2 3l-2 5H9l-6-7q0-3 3-2zM5 8Q3 4 7 2m8 0q3 1 2 4',
}
</script>

<template>
  <svg :class="{ directive }" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path :d="icons[slug] ?? 'M7 6l-5 6 5 6m10-12 5 6-5 6M14 4l-4 16'" />
  </svg>
</template>

<style scoped>
svg {
  width: 70px;
  height: 70px;
  padding: 16px;
  border-radius: 18px;
  color: var(--vp-c-brand-1);
  background: color-mix(in srgb, currentColor 10%, var(--vp-c-bg));
  border: 1px solid color-mix(in srgb, currentColor 18%, var(--vp-c-bg));
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.directive {
  color: var(--el-color-success);
}
</style>
