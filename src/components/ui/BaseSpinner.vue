<script setup lang="ts">
withDefaults(defineProps<{ size?: number; label?: string }>(), {
  size: 24,
  label: 'Loading',
})
</script>

<template>
  <span role="status" :aria-label="label" class="inline-flex items-center justify-center">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      fill="none"
      class="animate-spin text-brand-500 motion-reduce:animate-none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-20" />
      <path
        d="M22 12a10 10 0 0 1-10 10"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      />
    </svg>
    <span class="sr-only">{{ label }}</span>
  </span>
</template>
