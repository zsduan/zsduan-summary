<script setup lang="ts">
import { version } from '../../../package.json'
withDefaults(defineProps<{ showLanguageNote?: boolean }>(), { showLanguageNote: true })
</script>

<template>
  <div class="docs-package-info">
    <p class="docs-package-info__version">
      当前构建版本
      <a class="docs-npm-badge" href="https://www.npmjs.com/package/dzs-ui" target="_blank" rel="noopener noreferrer" :aria-label="`在 npm 查看 dzs-ui，文档构建版本 ${version}`">
        <span>npm</span><strong>v{{ version }}</strong>
      </a>
    </p>
    <p v-if="showLanguageNote" class="docs-language-note">英文文档正在适配中，目前仅提供中文文档站。</p>
  </div>
</template>
