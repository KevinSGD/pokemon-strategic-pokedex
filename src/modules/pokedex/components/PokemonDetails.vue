<script setup lang="ts">
import { computed } from 'vue'

import type { Pokemon } from '@/types/pokemon'
import { moveNameEs } from '@/i18n/moves'
import AppCard from '@/components/ui/AppCard.vue'
import StatBar from '@/components/ui/StatBar.vue'
import TypeBadge from '@/components/ui/TypeBadge.vue'

const props = defineProps<{ pokemon: Pokemon }>()

const stats = computed(() => [
  { label: 'PS', value: props.pokemon.stats.hp },
  { label: 'Ataque', value: props.pokemon.stats.attack },
  { label: 'Defensa', value: props.pokemon.stats.defense },
  { label: 'At. Esp.', value: props.pokemon.stats.spAttack },
  { label: 'Def. Esp.', value: props.pokemon.stats.spDefense },
  { label: 'Velocidad', value: props.pokemon.stats.speed },
])

const total = computed(() => stats.value.reduce((sum, stat) => sum + stat.value, 0))

// Sutil resplandor con el color del tipo primario del Pokémon.
const glow = computed(() => `var(--color-type-${props.pokemon.types[0]})`)
</script>

<template>
  <AppCard>
    <div class="flex flex-col gap-6 sm:flex-row">
      <!-- Retrato -->
      <div class="flex shrink-0 flex-col items-center gap-3 sm:w-44">
        <div class="relative">
          <div
            class="absolute inset-0 rounded-full opacity-30 blur-2xl"
            :style="{ backgroundColor: glow }"
            aria-hidden="true"
          />
          <img
            :src="pokemon.sprite"
            :alt="pokemon.name"
            class="relative h-40 w-40 object-contain"
          />
        </div>
        <div class="text-center">
          <div class="flex items-baseline justify-center gap-2">
            <h2 class="text-xl font-bold text-white">{{ pokemon.name }}</h2>
            <span class="font-mono text-xs tabular-nums text-slate-500">
              #{{ String(pokemon.id).padStart(3, '0') }}
            </span>
          </div>
          <div class="mt-2 flex flex-wrap justify-center gap-1.5">
            <TypeBadge v-for="type in pokemon.types" :key="type" :type="type" />
          </div>
        </div>
      </div>

      <!-- Estadísticas y movimientos -->
      <div class="min-w-0 flex-1">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-sm font-semibold text-slate-200">Estadísticas base</h3>
          <span class="text-xs text-slate-500">
            Total <span class="font-mono tabular-nums text-slate-300">{{ total }}</span>
          </span>
        </div>

        <div class="space-y-2.5">
          <StatBar
            v-for="stat in stats"
            :key="stat.label"
            :label="stat.label"
            :value="stat.value"
          />
        </div>

        <h3 class="mt-6 mb-2 text-sm font-semibold text-slate-200">Movimientos</h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="move in pokemon.moves"
            :key="move.name"
            class="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs"
          >
            <span class="font-medium text-slate-200">{{ moveNameEs(move.name) }}</span>
            <TypeBadge :type="move.type" />
            <span class="font-mono tabular-nums text-slate-400">{{ move.power }}</span>
          </span>
        </div>
      </div>
    </div>
  </AppCard>
</template>
