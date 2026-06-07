<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue'

import type { Pokemon } from '@/types/pokemon'
import { searchPokemon } from '@/data/pokemonData'
import TypeBadge from '@/components/ui/TypeBadge.vue'

withDefaults(defineProps<{ placeholder?: string }>(), {
  placeholder: 'Busca por nombre, tipo o #número…',
})

const emit = defineEmits<{ select: [pokemon: Pokemon] }>()

const MAX_RESULTS = 8

const query = ref('')
const isOpen = ref(false)
const highlightedIndex = ref(0)

const inputId = useId()
const listboxId = useId()

// Data is local, so filtering is instantaneous — no debounce or network needed.
const allMatches = computed(() => searchPokemon(query.value))
const results = computed(() => allMatches.value.slice(0, MAX_RESULTS))
const hiddenCount = computed(() => Math.max(0, allMatches.value.length - results.value.length))

const optionId = (pokemon: Pokemon): string => `${listboxId}-option-${pokemon.id}`
const activeDescendant = computed(() =>
  isOpen.value && results.value[highlightedIndex.value]
    ? optionId(results.value[highlightedIndex.value])
    : undefined,
)

// Keep the highlight valid whenever the result set changes.
watch(results, () => {
  highlightedIndex.value = 0
})

function open(): void {
  isOpen.value = true
}

function close(): void {
  isOpen.value = false
}

function clear(): void {
  query.value = ''
  open()
}

function choose(pokemon: Pokemon): void {
  query.value = pokemon.name
  emit('select', pokemon)
  close()
}

async function moveHighlight(delta: number): Promise<void> {
  if (!isOpen.value) {
    open()
    return
  }
  const count = results.value.length
  if (count === 0) return
  highlightedIndex.value = (highlightedIndex.value + delta + count) % count
  await nextTick()
  document
    .getElementById(optionId(results.value[highlightedIndex.value]))
    ?.scrollIntoView({ block: 'nearest' })
}

function onKeydown(event: KeyboardEvent): void {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      void moveHighlight(1)
      break
    case 'ArrowUp':
      event.preventDefault()
      void moveHighlight(-1)
      break
    case 'Enter': {
      const target = results.value[highlightedIndex.value]
      if (isOpen.value && target) {
        event.preventDefault()
        choose(target)
      }
      break
    }
    case 'Escape':
      close()
      break
  }
}
</script>

<template>
  <div class="relative w-full">
    <label :for="inputId" class="sr-only">Buscar Pokémon</label>

    <!-- Campo de búsqueda -->
    <div class="relative">
      <span
        class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />
          <path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </span>

      <input
        :id="inputId"
        v-model="query"
        type="search"
        autocomplete="off"
        role="combobox"
        aria-haspopup="listbox"
        :aria-expanded="isOpen"
        :aria-controls="listboxId"
        aria-autocomplete="list"
        :aria-activedescendant="activeDescendant"
        :placeholder="placeholder"
        class="w-full rounded-xl border border-white/10 bg-slate-900/70 py-3 pl-11 pr-10 text-sm text-slate-100 shadow-lg shadow-black/20 outline-none backdrop-blur-xl transition-colors placeholder:text-slate-500 focus:border-brand-500/50 focus:bg-slate-900/90 [&::-webkit-search-cancel-button]:appearance-none"
        @focus="open"
        @input="open"
        @keydown="onKeydown"
        @blur="close"
      />

      <button
        v-if="query"
        type="button"
        aria-label="Borrar búsqueda"
        class="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-500 transition-colors hover:text-slate-200"
        @mousedown.prevent
        @click="clear"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6 6 18"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </div>

    <!-- Desplegable de resultados -->
    <Transition name="dropdown">
      <ul
        v-if="isOpen"
        :id="listboxId"
        role="listbox"
        class="absolute z-30 mt-2 max-h-80 w-full overflow-auto rounded-xl border border-white/10 bg-slate-900/95 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
      >
        <template v-if="results.length">
          <li
            v-for="(pokemon, index) in results"
            :id="optionId(pokemon)"
            :key="pokemon.id"
            role="option"
            :aria-selected="index === highlightedIndex"
            class="flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 transition-colors"
            :class="index === highlightedIndex ? 'bg-white/10' : 'hover:bg-white/5'"
            @mousedown.prevent
            @click="choose(pokemon)"
            @mouseenter="highlightedIndex = index"
          >
            <img
              :src="pokemon.sprite"
              :alt="pokemon.name"
              loading="lazy"
              class="h-10 w-10 shrink-0 object-contain"
            />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-slate-100">{{ pokemon.name }}</p>
              <div class="mt-0.5 flex flex-wrap gap-1">
                <TypeBadge v-for="type in pokemon.types" :key="type" :type="type" />
              </div>
            </div>
            <span class="shrink-0 font-mono text-xs tabular-nums text-slate-500">
              #{{ String(pokemon.id).padStart(3, '0') }}
            </span>
          </li>

          <li
            v-if="hiddenCount > 0"
            class="px-2.5 pt-2 pb-1 text-center text-xs text-slate-500"
            aria-hidden="true"
          >
            + {{ hiddenCount }} más — escribe para filtrar los {{ hiddenCount + results.length }} disponibles
          </li>
        </template>

        <li v-else class="px-3 py-6 text-center text-sm text-slate-500">
          No se encontró ningún Pokémon para "{{ query }}".
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
@media (prefers-reduced-motion: reduce) {
  .dropdown-enter-active,
  .dropdown-leave-active {
    transition: none;
  }
}
</style>
