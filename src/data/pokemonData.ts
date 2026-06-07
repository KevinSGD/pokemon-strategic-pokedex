/**
 * Public data-access API for the static Kanto (Generation I) Pokédex.
 *
 * The raw 151-entry dataset lives in the auto-generated `pokedex.data.ts`
 * (see scripts/generate-pokedex.mjs). This module re-exports it alongside the
 * lookup/search helpers the app consumes. No runtime network requests.
 */
import type { Pokemon } from '@/types/pokemon'
import { KANTO_POKEDEX } from './pokedex.data'

const ARTWORK_BASE =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork'

/** Builds the official-artwork URL for a National Dex id. */
export function spriteUrl(id: number): string {
  return `${ARTWORK_BASE}/${id}.png`
}

export { KANTO_POKEDEX }

/** Finds a Pokémon by its National Dex id. */
export function getPokemonById(id: number): Pokemon | undefined {
  return KANTO_POKEDEX.find((pokemon) => pokemon.id === id)
}

/**
 * Case-insensitive search across name, id and type. An empty query returns the
 * full Pokédex so the dropdown can act as a browse affordance.
 */
export function searchPokemon(query: string): Pokemon[] {
  const q = query.trim().toLowerCase()
  if (!q) return KANTO_POKEDEX
  return KANTO_POKEDEX.filter(
    (pokemon) =>
      pokemon.name.toLowerCase().includes(q) ||
      String(pokemon.id) === q ||
      pokemon.types.some((type) => type.includes(q)),
  )
}
