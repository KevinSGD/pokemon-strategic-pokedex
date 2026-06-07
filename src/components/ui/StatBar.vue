<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    label: string
    value: number
    /** Max base stat value; the canonical ceiling is 255. */
    max?: number
  }>(),
  { max: 255 },
)

// `display` drives the bar width and animates from 0 -> value, both on mount
// and whenever the value changes (e.g. selecting a different Pokémon).
const display = ref(0)
const percent = computed(() => Math.min(100, Math.round((display.value / props.max) * 100)))

// Colour reflects the *real* value immediately: critical (red) -> average
// (amber) -> excellent (green).
const colorClass = computed(() => {
  if (props.value < 50) return 'bg-rose-500'
  if (props.value < 90) return 'bg-amber-400'
  return 'bg-emerald-400'
})

onMounted(() => {
  requestAnimationFrame(() => {
    display.value = props.value
  })
})
watch(
  () => props.value,
  (next) => {
    display.value = next
  },
)
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="w-24 shrink-0 text-xs font-medium uppercase tracking-wide text-slate-400">
      {{ label }}
    </span>
    <span class="w-9 shrink-0 text-right font-mono text-sm tabular-nums text-slate-100">
      {{ value }}
    </span>
    <div
      class="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-800/80"
      role="progressbar"
      :aria-valuenow="value"
      :aria-valuemin="0"
      :aria-valuemax="max"
      :aria-label="label"
    >
      <div
        class="h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
        :class="colorClass"
        :style="{ width: `${percent}%` }"
      />
    </div>
  </div>
</template>
