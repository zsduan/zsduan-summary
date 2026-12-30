<script setup lang="ts">
import { ref } from 'vue'
import { DzsProgress } from '../../src/components/dzs-progress'

defineProps<{ variant?: 'circle' | 'animation' | 'color' }>()
const value = ref(68)
const duration = ref(3)
const colors = [
  { color: '#e6a23c', percentage: 35 },
  { color: '#409eff', percentage: 75 },
  { color: '#16a085', percentage: 100 },
]
</script>

<template>
  <div class="demo-box vp-raw progress-demo">
    <template v-if="variant === 'circle'">
      <div class="rings">
        <DzsProgress type="circle" :percentage="value" />
        <DzsProgress type="dashboard" :percentage="value" :width="138" :stroke-width="10" :color="colors">
          <template #default="{ percentage }">
            <strong>{{ percentage }}%</strong>
            <small>已完成</small>
          </template>
        </DzsProgress>
      </div>
      <label>进度 <input v-model.number="value" type="range" min="0" max="100" /></label>
    </template>
    <template v-else-if="variant === 'animation'">
      <DzsProgress :percentage="40" :duration="duration" indeterminate :show-text="false" />
      <DzsProgress :percentage="60" striped :stroke-width="14" />
      <DzsProgress
        :percentage="80"
        striped
        striped-flow
        :duration="duration"
        :stroke-width="14"
        status="success"
      />
      <label>动画周期 <input v-model.number="duration" type="range" min="1" max="6" />{{ duration }} 秒</label>
    </template>
    <template v-else-if="variant === 'color'">
      <DzsProgress :percentage="value" :color="colors" :format="(n) => n + ' MB'" />
      <DzsProgress
        :percentage="value"
        :stroke-width="22"
        text-inside
        :color="(n) => (n >= 80 ? '#16a085' : '#6366f1')"
      />
      <label>进度 <input v-model.number="value" type="range" min="0" max="100" /></label>
    </template>
    <template v-else>
      <DzsProgress :percentage="50" />
      <DzsProgress :percentage="100" status="success" />
      <DzsProgress :percentage="72" status="warning" />
      <DzsProgress :percentage="35" status="exception" />
    </template>
  </div>
</template>

<style scoped>
.progress-demo {
  display: grid;
  gap: 18px;
}
.rings {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  flex-wrap: wrap;
  gap: 20px;
}
.rings small {
  display: block;
  margin-top: 7px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}
label {
  justify-content: center;
}
input[type='range'] {
  accent-color: var(--el-color-primary);
}
</style>
