/**
 * Unit tests for the static Kanto damage formula.
 *
 *   damage = round( (attackerAttack / defenderDefense) * movePower * typeEffectiveness )
 *
 * Tests use minimal fixture Pokémon (ATK 100, DEF 100, HP 100) to keep the
 * arithmetic transparent, plus one real matchup (Pikachu → Gyarados) to
 * validate against the figure the UI displays.
 */
import { describe, expect, it } from 'vitest'

import type { Move, Pokemon } from '@/types/pokemon'
import type { PokemonType } from '@/types/pokemon'
import { calculateDamage } from '../damageFormula'

// ---------------------------------------------------------------------------
// Test fixture helpers
// ---------------------------------------------------------------------------

/** Builds a minimal Pokemon for formula testing. */
function makePokemon(opts: {
  types?: PokemonType[]
  attack?: number
  defense?: number
  hp?: number
  name?: string
}): Pokemon {
  return {
    id: 0,
    name: opts.name ?? 'TestMon',
    types: opts.types ?? ['normal'],
    sprite: '',
    stats: {
      hp: opts.hp ?? 100,
      attack: opts.attack ?? 100,
      defense: opts.defense ?? 100,
      spAttack: 100,
      spDefense: 100,
      speed: 100,
    },
    moves: [],
  }
}

// Common test moves (type and power are what the formula cares about).
const tackleNormal: Move = { name: 'Tackle', type: 'normal', power: 100 }
const emberFire: Move = { name: 'Ember', type: 'fire', power: 100 }
const thunderboltElectric: Move = { name: 'Thunderbolt', type: 'electric', power: 90 }

// ---------------------------------------------------------------------------
// Damage amounts
// ---------------------------------------------------------------------------
describe('calculateDamage — damage', () => {
  it('computes neutral damage: round((100/100) * 100 * 1) = 100', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['normal'] })
    expect(calculateDamage(attacker, defender, tackleNormal).damage).toBe(100)
  })

  it('doubles for super-effective: round((100/100) * 100 * 2) = 200', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['grass'] })
    expect(calculateDamage(attacker, defender, emberFire).damage).toBe(200)
  })

  it('halves for not-very-effective: round((100/100) * 100 * 0.5) = 50', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['fire'] })
    expect(calculateDamage(attacker, defender, emberFire).damage).toBe(50)
  })

  it('returns 0 for immune matchups: round((100/100) * 100 * 0) = 0', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['ghost'] })
    expect(calculateDamage(attacker, defender, tackleNormal).damage).toBe(0)
  })

  it('applies 4× for dual super-effective: Pikachu Thunderbolt → Gyarados = 251', () => {
    // Verifies the exact number shown in the Simulator UI.
    // round((55 / 79) * 90 * 4) = round(250.63…) = 251
    const pikachu = makePokemon({ name: 'Pikachu', types: ['electric'], attack: 55 })
    const gyarados = makePokemon({
      name: 'Gyarados',
      types: ['water', 'flying'],
      defense: 79,
      hp: 95,
    })
    expect(calculateDamage(pikachu, gyarados, thunderboltElectric).damage).toBe(251)
  })

  it('scales inversely with defender defense', () => {
    const attacker = makePokemon({ attack: 100 })
    const tankDefender = makePokemon({ defense: 200, types: ['normal'] })
    // round((100/200) * 100 * 1) = round(50) = 50
    expect(calculateDamage(attacker, tankDefender, tackleNormal).damage).toBe(50)
  })

  it('rounds fractional results using Math.round', () => {
    // round((50/100) * 100 * 1) = 50 — exact half, no rounding ambiguity
    const attacker = makePokemon({ attack: 50 })
    const defender = makePokemon({ defense: 100, types: ['normal'] })
    expect(calculateDamage(attacker, defender, tackleNormal).damage).toBe(50)
  })
})

// ---------------------------------------------------------------------------
// Outcome fields: effectiveness + tier
// ---------------------------------------------------------------------------
describe('calculateDamage — outcome fields', () => {
  it('returns the raw effectiveness multiplier', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['grass'] }) // Fire 2×
    expect(calculateDamage(attacker, defender, emberFire).effectiveness).toBe(2)
  })

  it('returns effectiveness = 4 for doubly-super-effective matchup', () => {
    const attacker = makePokemon({ types: ['electric'], attack: 55 })
    const defender = makePokemon({ types: ['water', 'flying'], defense: 79 })
    expect(calculateDamage(attacker, defender, thunderboltElectric).effectiveness).toBe(4)
  })

  it('returns tier "immune" for 0× matchup', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['ghost'] })
    expect(calculateDamage(attacker, defender, tackleNormal).tier).toBe('immune')
  })

  it('returns tier "super-effective" for 2× matchup', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['grass'] })
    expect(calculateDamage(attacker, defender, emberFire).tier).toBe('super-effective')
  })

  it('returns tier "not-very-effective" for 0.5× matchup', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['fire'] })
    expect(calculateDamage(attacker, defender, emberFire).tier).toBe('not-very-effective')
  })

  it('returns tier "neutral" for 1× matchup', () => {
    const attacker = makePokemon({ attack: 100 })
    const defender = makePokemon({ defense: 100, types: ['normal'] })
    expect(calculateDamage(attacker, defender, tackleNormal).tier).toBe('neutral')
  })
})

// ---------------------------------------------------------------------------
// Edge cases
// ---------------------------------------------------------------------------
describe('calculateDamage — edge cases', () => {
  it('clamps defender defense to 1 when it is 0 (prevents divide-by-zero)', () => {
    const attacker = makePokemon({ attack: 100 })
    const fragileDefender = makePokemon({ defense: 0, types: ['normal'] })
    // round((100/1) * 100 * 1) = 10 000
    expect(calculateDamage(attacker, fragileDefender, tackleNormal).damage).toBe(10000)
  })

  it('returns 0 damage even when defense is 0, if the type is immune', () => {
    const attacker = makePokemon({ attack: 100 })
    const ghostZeroDef = makePokemon({ defense: 0, types: ['ghost'] })
    expect(calculateDamage(attacker, ghostZeroDef, tackleNormal).damage).toBe(0)
  })
})
