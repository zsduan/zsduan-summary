<script setup lang="ts">
import { ref } from 'vue'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsLicensePlateKeyboard } from '../../src/components/dzs-license-plate-keyboard'
import type { DzsLicensePlateKeyboardExpose } from '../../src'
const keyboard = ref<DzsLicensePlateKeyboardExpose>()
const plate = ref('')
const message = ref('点击输入框或“打开键盘”，在电脑或手机端输入车牌。')
const plateField = ref<HTMLElement | null>(null)
</script>
<template>
  <div class="demo-box migration-demo vp-raw">
    <div ref="plateField" class="plate-demo__field"><el-input v-model="plate" readonly placeholder="点此打开车牌键盘" @click="keyboard?.show()" @focus="keyboard?.show()" /></div>
    <div class="demo-row"><dzs-button @click="keyboard?.show()">打开键盘</dzs-button><dzs-button @click="message = keyboard?.validatePlateNumber() ? '车牌格式有效' : '当前内容不符合演示校验规则'">检查车牌</dzs-button><span>{{ message }}</span></div>
    <dzs-license-plate-keyboard ref="keyboard" v-model="plate" :is-show="false" :overlay-target="plateField" @change="message = '已输入 ' + $event" @complete="message = '完成输入：' + $event" />
    <div class="plate-demo__preview">当前车牌：{{ plate || '尚未输入' }}</div>
  </div>
</template>
