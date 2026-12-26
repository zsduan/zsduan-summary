<template>
  <el-table-column v-bind="columnProps">
    <template v-if="item.children?.length" #default>
      <dzs-table-column v-for="(child, index) in item.children" :key="columnId(child, index)" :item="child" :slots="slots" />
    </template>
    <template v-else-if="item.render || item.isSlot || (item.key && slots[item.key])" #default="scope">
      <table-render v-if="item.render" :content="() => item.render!(scope.row, { ...scope, value: cellValue(scope.row, item.key ?? String(item.props?.prop ?? '')) })" />
      <component v-else-if="item.key && slots[item.key]" :is="slots[item.key]" v-bind="scope" :value="cellValue(scope.row, item.key)" />
      <span v-else>{{ cellValue(scope.row, item.key) }}</span>
    </template>
    <template v-if="item.renderHeader || (item.key && slots[item.key + 'Header'])" #header="scope">
      <table-render v-if="item.renderHeader" :content="() => item.renderHeader!(item, scope)" />
      <component v-else :is="slots[(item.key || '') + 'Header']" v-bind="scope" :item="item" />
    </template>
  </el-table-column>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import type { Slots } from 'vue'
import { TableRender, cellValue, columnId } from './helpers'
import type { TableHeader } from './types'

defineOptions({ name: 'DzsTableColumn' })
const props = defineProps<{ item: TableHeader; slots: Slots }>()
const columnProps = computed(() => ({ label: props.item.label, prop: props.item.key, width: props.item.width, ...props.item.props }))
</script>
