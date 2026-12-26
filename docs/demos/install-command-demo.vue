<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ mode: 'existing' | 'first-install' }>()
const manager = ref<'pnpm' | 'npm' | 'yarn'>('pnpm')
const commands = computed(() => {
  const packages = props.mode === 'existing' ? 'dzs-ui' : 'dzs-ui vue element-plus'
  return { pnpm: `pnpm add ${packages}`, npm: `npm install ${packages}`, yarn: `yarn add ${packages}` }
})
</script>

<template>
  <div class="install-command-demo">
    <el-tabs v-model="manager" type="border-card" aria-label="选择包管理器">
      <el-tab-pane v-for="(command, name) in commands" :key="name" :label="name" :name="name">
        <pre><code>$ {{ command }}</code></pre>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped>
.install-command-demo { margin: 16px 0; }
.install-command-demo pre { margin: 0; padding: 16px; border-radius: 7px; background: var(--vp-code-block-bg); color: var(--vp-c-text-1); overflow-x: auto; }
.install-command-demo code { color: inherit; font: 13px/1.6 ui-monospace, Consolas, monospace; }
</style>
