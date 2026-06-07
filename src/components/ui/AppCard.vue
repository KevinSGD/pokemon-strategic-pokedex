<script setup lang="ts">
// Glassmorphic surface used across the app.
withDefaults(
  defineProps<{
    /** Rendered element / component. */
    as?: string
    /** Adds hover affordances for clickable cards. */
    interactive?: boolean
  }>(),
  { as: 'div', interactive: false },
)
</script>

<template>
  <component
    :is="as"
    class="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/30 backdrop-blur-xl transition duration-300"
    :class="
      interactive
        ? 'cursor-pointer hover:-translate-y-0.5 hover:border-brand-500/40 hover:bg-white/[0.07] motion-reduce:hover:translate-y-0'
        : ''
    "
  >
    <slot />
  </component>
</template>
