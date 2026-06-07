<script setup lang="ts">
import DamageCalculator from '@/modules/combat/components/DamageCalculator.vue'
</script>

<template>
  <section class="space-y-8">
    <header class="space-y-3">
      <h1 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Calculadora de Daño
      </h1>
      <p class="max-w-2xl text-pretty text-slate-400">
        Elige dos Pokémon de Kanto, selecciona un movimiento y la matriz de tipos Gen-I calcula el
        resultado al instante — 100 % estático, sin llamadas a la red.
      </p>
    </header>

    <DamageCalculator />
  </section>
</template>
