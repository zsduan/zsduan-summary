<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { generateTheme, hexToRgb, mix, rgbToHex, setTheme } from '../../src/tools/color'

defineProps<{ variant: 'convert' | 'mix' | 'generate' | 'local' | 'scss' }>()
const hex = ref('#409eff')
const rgb = ref({ r: 64, g: 158, b: 255 })
const first = ref('#409eff')
const second = ref('#ffffff')
const weight = ref(90)
const primary = ref('#409eff')
const localColor = ref('#16a085')
const localTarget = ref<HTMLElement>()
const convertedRgb = computed(() => {
  try { return JSON.stringify(hexToRgb(hex.value)) }
  catch { return '请输入三位或六位十六进制颜色' }
})
const convertedHex = computed(() => {
  try { return rgbToHex({ r: Number(rgb.value.r), g: Number(rgb.value.g), b: Number(rgb.value.b) }) }
  catch { return 'RGB 通道需要是有限数值' }
})
const mixed = computed(() => mix(first.value, second.value, weight.value / 100))
const palette = computed(() => generateTheme(primary.value))
const scssTheme = { ...generateTheme('#7254f3'), '--el-border-radius-base': '6px', '--el-font-size-base': '14px' }
function applyLocal() {
  if (localTarget.value) setTheme(localColor.value, { target: localTarget.value })
}
onMounted(applyLocal)
</script>

<template>
  <div class="demo-box">
    <template v-if="variant === 'convert'">
      <div class="demo-row demo-color-fields"><label>HEX <input v-model="hex" aria-label="十六进制颜色" /></label><output class="demo-output" aria-live="polite">{{ convertedRgb }}</output></div>
      <div class="demo-row demo-color-fields"><label v-for="channel in (['r', 'g', 'b'] as const)" :key="channel">{{ channel.toUpperCase() }} <input v-model.number="rgb[channel]" type="number" :aria-label="'RGB ' + channel" /></label></div>
      <output class="demo-output" aria-live="polite">{{ convertedHex }}</output>
    </template>
    <template v-else-if="variant === 'mix'">
      <div class="demo-row demo-color-fields"><label>原色 <input v-model="first" type="color" aria-label="混色原色" /></label><label>目标色 <input v-model="second" type="color" aria-label="混色目标色" /></label><label>目标色占比 <input v-model.number="weight" type="range" min="0" max="100" aria-label="目标色占比" />{{ weight }}%</label></div>
      <div class="demo-row"><span class="demo-color-sample" :style="{ background: mixed }" /><output class="demo-output" aria-live="polite">{{ mixed }}</output></div>
    </template>
    <template v-else-if="variant === 'generate'">
      <div class="demo-row"><label>主色 <input v-model="primary" type="color" aria-label="生成主题的主色" /></label><code>{{ primary }}</code></div>
      <div class="demo-palette"><div v-for="(value, key) in palette" :key="key"><span :style="{ background: value }" /><code>{{ value }}</code></div></div>
      <pre class="demo-status">{{ JSON.stringify(palette, null, 2) }}</pre>
    </template>
    <template v-else-if="variant === 'local'">
      <div class="demo-row"><label>局部颜色 <input v-model="localColor" type="color" aria-label="局部主题色" @input="applyLocal" /></label><dzs-button type="primary">跟随全站主题</dzs-button></div>
      <div ref="localTarget" class="demo-local-theme"><p>只有这个区域随上方颜色变化</p><div class="demo-row"><dzs-button type="primary">局部按钮</dzs-button><el-button type="primary">局部 ElButton</el-button></div></div>
    </template>
    <template v-else>
      <div class="demo-local-theme" :style="scssTheme"><p>编译后效果预览：主色 #7254f3，圆角 6px</p><div class="demo-row"><dzs-button type="primary">主题按钮</dzs-button><dzs-button type="primary" plain>朴素按钮</dzs-button><el-button type="primary">原生组件</el-button></div></div>
    </template>
  </div>
</template>
