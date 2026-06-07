/**
 * Domain model for the static Kanto (Generation I) dataset.
 *
 * Generation I only has 15 elemental types (no Dark / Steel / Fairy), so the
 * `PokemonType` union is intentionally narrowed — using a non-Kanto type
 * anywhere in `pokemonData.ts` becomes a compile-time error.
 */

export const POKEMON_TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
] as const

export type PokemonType = (typeof POKEMON_TYPES)[number]

/** The six base stats (modern split: Special -> Sp. Atk / Sp. Def). */
export interface BaseStats {
  hp: number
  attack: number
  defense: number
  spAttack: number
  spDefense: number
  speed: number
}

/** A compact, iconic move: just what the static damage calculator needs. */
export interface Move {
  name: string
  type: PokemonType
  power: number
}

export interface Pokemon {
  id: number
  name: string
  /** One or two elemental types. */
  types: PokemonType[]
  sprite: string
  stats: BaseStats
  moves: Move[]
}
