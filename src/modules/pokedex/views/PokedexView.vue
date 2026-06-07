<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { usePokedexStore } from '@/store/pokedex.store'
import PokemonSearch from '@/modules/pokedex/components/PokemonSearch.vue'
import PokemonDetails from '@/modules/pokedex/components/PokemonDetails.vue'
import AppCard from '@/components/ui/AppCard.vue'

const store = usePokedexStore()
const { selectedPokemon, totalCount } = storeToRefs(store)
</script>

<template>
  <section class="space-y-8">
    <!-- Encabezado -->
    <header class="space-y-3">
      <h1 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">Pokédex Estratégica</h1>
      <p class="max-w-2xl text-pretty text-slate-400">
        Los {{ totalCount }} Pokémon de Kanto — 100 % estático, sin llamadas a la red. Busca por
        nombre, tipo o número de Pokédex.
      </p>
    </header>

    <!-- Búsqueda reactiva -->
    <div class="relative z-20">
      <PokemonSearch @select="store.select" />
    </div>

    <!-- Detalles del Pokémon seleccionado / estado vacío -->
    <Transition name="fade" mode="out-in">
      <PokemonDetails v-if="selectedPokemon" :key="selectedPokemon.id" :pokemon="selectedPokemon" />
      <AppCard v-else>
        <p class="py-6 text-center text-sm text-slate-500">
          Busca y selecciona un Pokémon para ver sus estadísticas.
        </p>
      </AppCard>
    </Transition>
  </section>
</template>
