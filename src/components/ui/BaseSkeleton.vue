<script setup lang="ts">
// Reserves layout space while async content loads (prevents layout shift).
withDefaults(defineProps<{ width?: string; height?: string; rounded?: string }>(), {
  width: '100%',
  height: '1rem',
  rounded: '0.5rem',
})
</script>

<template>
  <div
    class="animate-pulse bg-slate-700/40 motion-reduce:animate-none"
    :style="{ width, height, borderRadius: rounded }"
    aria-hidden="true"
  />
</template>
