<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import type { Move, Pokemon } from '@/types/pokemon'
import { moveNameEs } from '@/i18n/moves'
import { useDamageCalculator } from '@/modules/combat/composables/useDamageCalculator'
import type { EffectivenessTier } from '@/modules/combat/logic/typeChart'
import PokemonSearch from '@/modules/pokedex/components/PokemonSearch.vue'
import AppCard from '@/components/ui/AppCard.vue'
import TypeBadge from '@/components/ui/TypeBadge.vue'

/* ---------------------------------------------------------------------------
 * Estado
 * ------------------------------------------------------------------------- */
const { attacker, defender, selectedMove, outcome, damagePercent, isKnockout, reset } =
  useDamageCalculator()

/**
 * Se incrementa al reiniciar para forzar el re-montaje de cada PokemonSearch
 * y limpiar sus campos de texto internos.
 */
const resetKey = ref(0)

/** Selecciona el primer movimiento automáticamente al elegir un atacante. */
watch(attacker, (poke) => {
  selectedMove.value = poke?.moves[0] ?? null
})

function setAttacker(pokemon: Pokemon): void {
  attacker.value = pokemon
}

function setDefender(pokemon: Pokemon): void {
  defender.value = pokemon
}

function pickMove(move: Move): void {
  selectedMove.value = move
}

function handleReset(): void {
  reset()
  resetKey.value++
}

/* ---------------------------------------------------------------------------
 * Etiquetas de efectividad
 * ------------------------------------------------------------------------- */
const TIER_DISPLAY: Record<EffectivenessTier, { label: string; classes: string; bar: string }> = {
  immune: {
    label: 'Inmune',
    classes: 'bg-slate-500/15 text-slate-300 ring-slate-400/30',
    bar: 'bg-slate-500',
  },
  'not-very-effective': {
    label: 'Poco eficaz',
    classes: 'bg-sky-500/15 text-sky-300 ring-sky-400/30',
    bar: 'bg-sky-400',
  },
  neutral: {
    label: 'Eficaz',
    classes: 'bg-slate-500/15 text-slate-200 ring-slate-400/30',
    bar: 'bg-amber-400',
  },
  'super-effective': {
    label: '¡Super eficaz!',
    classes: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
    bar: 'bg-emerald-400',
  },
}

const tier = computed(() => (outcome.value ? TIER_DISPLAY[outcome.value.tier] : null))

function formatMultiplier(value: number): string {
  if (value === 0) return '0×'
  if (value === 0.25) return '¼×'
  if (value === 0.5) return '½×'
  return `${value}×`
}
</script>

<template>
  <div class="space-y-6">
    <!-- ── Cuadrícula de selección ────────────────────────────────────────── -->
    <div class="grid gap-4 sm:grid-cols-[1fr_auto_1fr]">
      <!-- Slot atacante -->
      <AppCard class="space-y-4">
        <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Atacante</p>

        <PokemonSearch
          :key="`attacker-${resetKey}`"
          placeholder="Busca el atacante…"
          @select="setAttacker"
        />

        <Transition name="fade" mode="out-in">
          <div v-if="attacker" :key="attacker.id" class="flex items-center gap-3">
            <img
              :src="attacker.sprite"
              :alt="attacker.name"
              class="h-16 w-16 shrink-0 object-contain"
            />
            <div class="min-w-0">
              <p class="font-semibold text-white">{{ attacker.name }}</p>
              <div class="mt-1 flex flex-wrap gap-1">
                <TypeBadge v-for="type in attacker.types" :key="type" :type="type" />
              </div>
            </div>
          </div>
          <p v-else class="flex h-16 items-center text-sm italic text-slate-700">
            Sin atacante seleccionado
          </p>
        </Transition>

        <!-- Selector de movimiento -->
        <Transition name="fade">
          <div v-if="attacker" class="space-y-2">
            <p class="text-xs font-medium text-slate-500">Movimiento</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="move in attacker.moves"
                :key="move.name"
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors"
                :class="
                  selectedMove?.name === move.name
                    ? 'border-brand-500/50 bg-brand-500/15 text-brand-300'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10'
                "
                @click="pickMove(move)"
              >
                {{ moveNameEs(move.name) }}
                <TypeBadge :type="move.type" />
                <span class="font-mono tabular-nums text-slate-400">{{ move.power }}</span>
              </button>
            </div>
          </div>
        </Transition>
      </AppCard>

      <!-- Conector VS -->
      <div class="flex flex-col items-center justify-center gap-2 py-2 sm:px-2">
        <Transition name="fade">
          <div v-if="selectedMove" class="flex flex-col items-center gap-1.5 text-center">
            <TypeBadge :type="selectedMove.type" />
            <span class="max-w-[6rem] text-xs font-medium leading-tight text-slate-300">
              {{ moveNameEs(selectedMove.name) }}
            </span>
            <span class="font-mono text-xs tabular-nums text-slate-500">
              POD {{ selectedMove.power }}
            </span>
          </div>
        </Transition>
        <svg
          class="h-5 w-5 shrink-0 text-slate-600"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 12h14m0 0-5-5m5 5-5 5"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <!-- Slot defensor -->
      <AppCard class="space-y-4">
        <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Defensor</p>

        <PokemonSearch
          :key="`defender-${resetKey}`"
          placeholder="Busca el defensor…"
          @select="setDefender"
        />

        <Transition name="fade" mode="out-in">
          <div v-if="defender" :key="defender.id" class="flex items-center gap-3">
            <img
              :src="defender.sprite"
              :alt="defender.name"
              class="h-16 w-16 shrink-0 object-contain"
            />
            <div class="min-w-0">
              <p class="font-semibold text-white">{{ defender.name }}</p>
              <div class="mt-1 flex flex-wrap gap-1">
                <TypeBadge v-for="type in defender.types" :key="type" :type="type" />
              </div>
            </div>
          </div>
          <p v-else class="flex h-16 items-center text-sm italic text-slate-700">
            Sin defensor seleccionado
          </p>
        </Transition>
      </AppCard>
    </div>

    <!-- ── Tarjeta de resultado ───────────────────────────────────────────── -->
    <Transition name="fade">
      <AppCard v-if="outcome && tier && defender" class="space-y-5">
        <!-- Fila de encabezado -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-sm font-semibold text-slate-200">Resultado</h2>
          <div class="flex items-center gap-2">
            <span
              class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ring-1 ring-inset"
              :class="tier.classes"
            >
              {{ tier.label }} · {{ formatMultiplier(outcome.effectiveness) }}
            </span>
            <button
              type="button"
              class="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-400 transition-colors hover:border-white/20 hover:text-slate-200"
              @click="handleReset"
            >
              Reiniciar
            </button>
          </div>
        </div>

        <!-- Estadísticas: Daño / PS / Resultado -->
        <dl class="grid grid-cols-3 gap-4">
          <div>
            <dt class="text-xs text-slate-500">Daño</dt>
            <dd class="font-mono text-2xl font-semibold tabular-nums text-white">
              {{ outcome.damage }}
            </dd>
          </div>
          <div>
            <dt class="text-xs text-slate-500">PS del defensor</dt>
            <dd class="font-mono text-2xl font-semibold tabular-nums text-white">
              {{ defender.stats.hp }}
            </dd>
          </div>
          <div>
            <dt class="text-xs text-slate-500">Resultado</dt>
            <dd
              class="font-mono text-2xl font-semibold"
              :class="isKnockout ? 'text-rose-400' : 'text-emerald-400'"
            >
              {{ isKnockout ? 'KO' : 'Sobrevive' }}
            </dd>
          </div>
        </dl>

        <!-- Barra de daño animada -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs text-slate-500">
            <span>Daño causado vs PS</span>
            <span class="font-mono tabular-nums">{{ damagePercent }}%</span>
          </div>
          <div class="h-3 w-full overflow-hidden rounded-full bg-slate-800/80">
            <div
              class="h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
              :class="tier.bar"
              :style="{ width: `${damagePercent}%` }"
            />
          </div>
        </div>
      </AppCard>
    </Transition>
  </div>
</template>
