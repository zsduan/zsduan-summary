<template>
  <div ref="root" class="dzs-license-plate-keyboard">
    <Transition name="dzs-plate-fade"><div v-if="internalVisible && overlayTarget" class="dzs-license-plate-keyboard__overlay" :style="{ top: overlayTop }" @click.self="hide" /></Transition>
    <Transition name="dzs-plate-slide">
      <section v-if="internalVisible" class="dzs-license-plate-keyboard__panel keyboard" :style="{ bottom: cssSize(bottom, '0px') }" role="dialog" aria-label="车牌键盘" aria-modal="true">
        <header class="dzs-license-plate-keyboard__header"><span>{{ plateNumber || '请输入车牌号码' }}</span><div><button type="button" @click="removeLast">删除</button><button type="button" class="is-done" @click="hide">完成</button></div></header>
        <div class="dzs-license-plate-keyboard__grid">
          <button v-for="key in visibleKeys" :key="key" type="button" class="dzs-license-plate-keyboard__key" :class="{ 'is-action': key === '省份' || key === '字母', 'is-disabled': key !== '省份' && key !== '字母' && !canAppend(key) }" :disabled="key !== '省份' && key !== '字母' && !canAppend(key)" @click="press(key)">{{ key }}</button>
        </div>
      </section>
    </Transition>
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, toRaw, watch } from 'vue'
import { cssSize } from '../shared/content'
import type { DzsLicensePlateKeyboardExpose, DzsLicensePlateKeyboardProps } from './types'
defineOptions({ name: 'DzsLicensePlateKeyboard' })
const props = withDefaults(defineProps<DzsLicensePlateKeyboardProps>(), { modelValue: '', visible: false, bottom: '0px', allowPoliceO: false, maxLength: 8, overlayTarget: undefined })
const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
  (event: 'update:visible', value: boolean): void
  (event: 'change', value: string, plateNumber: string): void
  (event: 'del', plateNumber: string): void
  (event: 'complete', plateNumber: string): void
  (event: 'show' | 'hide'): void
}>()
const root = ref<HTMLElement>()
const internalVisible = ref(props.visible)
const overlayTop = ref('100vh')
const plateNumber = ref(props.modelValue)
const mode = ref<'province' | 'alphanumeric'>('province')
const provinces = Array.from('京沪粤浙苏津冀川渝鄂闽陕鲁湘辽皖赣豫桂晋云黑贵吉琼甘蒙新青宁藏')
const special = ['使', '港', '澳', '学', '警', '领', '挂']
const digits = Array.from('1234567890')
const letters = Array.from('QWERTYUPASDFGHJKLZXCVBNM')
const visibleKeys = computed(() => mode.value === 'province' ? [...provinces, '字母', ...special] : [...digits, ...letters, '省份'])
const knownTail = new Set(special)
const normalized = (value: string) => Array.from(value.trim().replace(/\s/g, '').toUpperCase())
function canAppend(value: string) {
  const plate = normalized(plateNumber.value)
  if (plate.length >= Math.min(8, Math.max(1, props.maxLength))) return false
  if (mode.value === 'province' && provinces.includes(value)) return plate.length === 0
  if (mode.value === 'province') return knownTail.has(value) && plate.length === expectedLength(plate) && isBasePlate(plate)
  if (mode.value !== 'alphanumeric' || value === '省份') return false
  const expected = expectedLength(plate)
  if (plate.length === 0) return false
  if (plate.length === 1) return /^[A-Z]$/.test(value) && value !== 'I' && (value !== 'O' || props.allowPoliceO)
  if (plate.length >= expected) return false
  if (!/^[A-Z0-9]$/.test(value) || value === 'I' || (value === 'O' && !props.allowPoliceO)) return false
  if (plate.length === 2 && /^[DF]$/.test(value)) return true
  if (plate.length === 3 && /^[DF]$/.test(plate[2])) return true
  return true
}
function validBase(plate: string[], index: number) { if (index === 0) return provinces.includes(plate[0]); if (index === 1) return /^[A-HJ-NP-Z]$/.test(plate[1]); return /^[A-HJ-NP-Z0-9]$/.test(plate[index]) }
function isBasePlate(plate: string[]) { return plate.length === expectedLength(plate) && plate.every((_, index) => validBase(plate, index)) }
function expectedLength(plate: string[]) { return plate.length >= 3 && /^[DF]$/.test(plate[2]) ? 8 : 7 }
function update(value: string) { plateNumber.value = value; emit('update:modelValue', value) }
function append(value: string) { if (!value || !Array.from(value).every(character => canAppend(character))) return; update(plateNumber.value + value); emit('change', value, plateNumber.value) }
function removeLast() { if (!plateNumber.value) return; update(Array.from(plateNumber.value).slice(0, -1).join('')); emit('del', plateNumber.value) }
function press(key: string) { if (key === '字母') mode.value = 'alphanumeric'; else if (key === '省份') mode.value = 'province'; else append(key) }
function validatePlateNumber(value = plateNumber.value) {
  const plate = normalized(value)
  if (plate.length < 7 || plate.length > 8 || !provinces.includes(plate[0]) || !/^[A-HJ-NP-Z]$/.test(plate[1])) return false
  const body = plate.slice(2)
  const hasSpecial = knownTail.has(plate[plate.length - 1])
  const regular = /^[A-HJ-NP-Z0-9]{5}$/.test(body.join('')) || (hasSpecial && /^[A-HJ-NP-Z0-9]{5}[使港澳学警领挂]$/.test(body.join('')))
  const energy = /^[DF][A-HJ-NP-Z0-9]{5}$/.test(body.join('')) || (hasSpecial && /^[DF][A-HJ-NP-Z0-9]{4}[挂学领警澳港使]$/.test(body.join('')))
  return regular || energy
}
function show() { measureOverlay(); internalVisible.value = true; emit('update:visible', true); emit('show'); void nextTick(() => { measureOverlay(); root.value?.querySelector<HTMLButtonElement>('button:not([disabled])')?.focus() }) }
function hide() { if (!internalVisible.value) return; internalVisible.value = false; emit('update:visible', false); emit('hide'); emit('complete', plateNumber.value) }
function toggle() {
  if (internalVisible.value) hide()
  else show()
}
function measureOverlay() {
  const target = typeof props.overlayTarget === 'string' ? document.querySelector<HTMLElement>(props.overlayTarget) : props.overlayTarget ? toRaw(props.overlayTarget) : null
  overlayTop.value = target ? `${Math.max(0, Math.min(window.innerHeight, target.getBoundingClientRect().bottom))}px` : '100vh'
}
function onKeydown(event: KeyboardEvent) { if (event.key === 'Escape' && internalVisible.value) hide() }
watch(() => props.modelValue, value => { if (value !== undefined && value !== plateNumber.value) plateNumber.value = value })
watch(() => props.visible, value => { internalVisible.value = value })
onMounted(() => { document.addEventListener('keydown', onKeydown); window.addEventListener('resize', measureOverlay); window.addEventListener('scroll', measureOverlay, true); measureOverlay(); void nextTick(measureOverlay) })
watch(() => props.overlayTarget, measureOverlay, { flush: 'post' })
watch(internalVisible, open => { if (open) void nextTick(measureOverlay) })
onBeforeUnmount(() => { document.removeEventListener('keydown', onKeydown); window.removeEventListener('resize', measureOverlay); window.removeEventListener('scroll', measureOverlay, true) })
defineExpose<DzsLicensePlateKeyboardExpose>({ show, hide, toggle, append, removeLast, validatePlateNumber, refreshOverlay: measureOverlay, plateNumber })
</script>
