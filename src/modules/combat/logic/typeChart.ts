/**
 * Generation I (Kanto) type-effectiveness matrix.
 *
 * Encoded as offensive relations: for each attacking type, only the matchups
 * that deviate from the neutral 1x are listed. This is the authentic 15-type
 * Gen-I chart — note the famous quirks: Bug and Poison are *mutually* super
 * effective, and Ghost is super effective against Psychic (the intended
 * behaviour; the original cartridge had a bug that made it deal no damage).
 */
import type { PokemonType } from '@/types/pokemon'

interface TypeRelations {
  superEffective?: PokemonType[] // 2x
  notVeryEffective?: PokemonType[] // 0.5x
  noEffect?: PokemonType[] // 0x
}

const TYPE_CHART: Record<PokemonType, TypeRelations> = {
  normal: { notVeryEffective: ['rock'], noEffect: ['ghost'] },
  fire: {
    superEffective: ['grass', 'ice', 'bug'],
    notVeryEffective: ['fire', 'water', 'rock', 'dragon'],
  },
  water: {
    superEffective: ['fire', 'ground', 'rock'],
    notVeryEffective: ['water', 'grass', 'dragon'],
  },
  electric: {
    superEffective: ['water', 'flying'],
    notVeryEffective: ['electric', 'grass', 'dragon'],
    noEffect: ['ground'],
  },
  grass: {
    superEffective: ['water', 'ground', 'rock'],
    notVeryEffective: ['fire', 'grass', 'poison', 'flying', 'bug', 'dragon'],
  },
  ice: {
    superEffective: ['grass', 'ground', 'flying', 'dragon'],
    notVeryEffective: ['fire', 'water', 'ice'],
  },
  fighting: {
    superEffective: ['normal', 'ice', 'rock'],
    notVeryEffective: ['poison', 'flying', 'psychic', 'bug'],
    noEffect: ['ghost'],
  },
  poison: {
    // Gen I: Poison is super effective against Bug (changed to 1x in Gen II).
    superEffective: ['grass', 'bug'],
    notVeryEffective: ['poison', 'ground', 'rock', 'ghost'],
  },
  ground: {
    superEffective: ['fire', 'electric', 'poison', 'rock'],
    notVeryEffective: ['grass', 'bug'],
    noEffect: ['flying'],
  },
  flying: {
    superEffective: ['grass', 'fighting', 'bug'],
    notVeryEffective: ['electric', 'rock'],
  },
  psychic: {
    superEffective: ['fighting', 'poison'],
    notVeryEffective: ['psychic'],
  },
  bug: {
    // Gen I: Bug is super effective against Poison (changed to 0.5x in Gen II).
    superEffective: ['grass', 'psychic', 'poison'],
    notVeryEffective: ['fire', 'fighting', 'flying', 'ghost'],
  },
  rock: {
    superEffective: ['fire', 'ice', 'flying', 'bug'],
    notVeryEffective: ['fighting', 'ground'],
  },
  ghost: {
    // Gen I: Ghost is super effective against Psychic (intended behaviour).
    superEffective: ['ghost', 'psychic'],
    noEffect: ['normal'],
  },
  dragon: {
    superEffective: ['dragon'],
  },
}

/** Multiplier for a single attacking type against a single defending type. */
export function getTypeMultiplier(attacking: PokemonType, defending: PokemonType): number {
  const relations = TYPE_CHART[attacking]
  if (relations.noEffect?.includes(defending)) return 0
  if (relations.superEffective?.includes(defending)) return 2
  if (relations.notVeryEffective?.includes(defending)) return 0.5
  return 1
}

/** Combined multiplier against a (possibly dual-type) defender. */
export function getEffectiveness(attacking: PokemonType, defenderTypes: PokemonType[]): number {
  return defenderTypes.reduce(
    (total, defending) => total * getTypeMultiplier(attacking, defending),
    1,
  )
}

export type EffectivenessTier = 'immune' | 'not-very-effective' | 'neutral' | 'super-effective'

export function getEffectivenessTier(multiplier: number): EffectivenessTier {
  if (multiplier === 0) return 'immune'
  if (multiplier < 1) return 'not-very-effective'
  if (multiplier > 1) return 'super-effective'
  return 'neutral'
}
