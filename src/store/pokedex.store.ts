/**
 * Global Pokédex store (Pinia, setup-store style).
 *
 * Backed entirely by the static local dataset — no async, no network. Holds the
 * currently selected Pokémon so the Pokédex and the damage calculator can share
 * it in later phases.
 */
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { Pokemon } from '@/types/pokemon'
import { KANTO_POKEDEX } from '@/data/pokemonData'

export const usePokedexStore = defineStore('pokedex', () => {
  const pokedex = ref<Pokemon[]>(KANTO_POKEDEX)
  const selectedPokemon = ref<Pokemon | null>(null)

  const totalCount = computed(() => pokedex.value.length)
  const hasSelection = computed(() => selectedPokemon.value !== null)

  function select(pokemon: Pokemon): void {
    selectedPokemon.value = pokemon
  }

  function clearSelection(): void {
    selectedPokemon.value = null
  }

  return {
    pokedex,
    selectedPokemon,
    totalCount,
    hasSelection,
    select,
    clearSelection,
  }
})
