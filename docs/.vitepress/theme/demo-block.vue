<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{ defaultOpen?: boolean }>(), { defaultOpen: false })
const expanded = ref(props.defaultOpen)
function onToggle(event: Event) {
  expanded.value = (event.currentTarget as HTMLDetailsElement).open
}
</script>

<template>
  <section class="demo-block">
    <div class="demo-block__preview"><slot /></div>
    <details class="demo-block__details" :open="expanded" @toggle="onToggle">
      <summary class="demo-block__toggle">
        <span aria-hidden="true">&lt;/&gt;</span>
        {{ expanded ? '收起代码' : '展开代码' }}
        <svg class="demo-block__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </summary>
      <div class="demo-block__source"><slot name="source" /></div>
    </details>
  </section>
</template>
