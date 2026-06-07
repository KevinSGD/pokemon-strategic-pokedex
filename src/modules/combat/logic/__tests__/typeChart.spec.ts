/**
 * Unit tests for the Gen-I type-effectiveness matrix.
 *
 * Covers the three public exports:
 *   getTypeMultiplier  — single attacking vs single defending type
 *   getEffectiveness   — attacking type vs a (possibly dual) defender
 *   getEffectivenessTier — numeric multiplier → categorical label
 *
 * Several tests explicitly assert the Gen-I quirks that differ from later
 * generations; the comments call out what changed and when.
 */
import { describe, expect, it } from 'vitest'

import { getEffectiveness, getEffectivenessTier, getTypeMultiplier } from '../typeChart'

// ---------------------------------------------------------------------------
// getTypeMultiplier
// ---------------------------------------------------------------------------
describe('getTypeMultiplier', () => {
  describe('neutral matchups', () => {
    it('returns 1 when neither side has a modifier', () => {
      expect(getTypeMultiplier('normal', 'normal')).toBe(1)
      expect(getTypeMultiplier('fire', 'normal')).toBe(1)
      expect(getTypeMultiplier('water', 'electric')).toBe(1)
    })
  })

  describe('super-effective matchups (2×)', () => {
    it('Fire → Grass, Ice, Bug', () => {
      expect(getTypeMultiplier('fire', 'grass')).toBe(2)
      expect(getTypeMultiplier('fire', 'ice')).toBe(2)
      expect(getTypeMultiplier('fire', 'bug')).toBe(2)
    })

    it('Water → Fire, Ground, Rock', () => {
      expect(getTypeMultiplier('water', 'fire')).toBe(2)
      expect(getTypeMultiplier('water', 'ground')).toBe(2)
      expect(getTypeMultiplier('water', 'rock')).toBe(2)
    })

    it('Electric → Water, Flying', () => {
      expect(getTypeMultiplier('electric', 'water')).toBe(2)
      expect(getTypeMultiplier('electric', 'flying')).toBe(2)
    })

    it('Psychic → Fighting, Poison', () => {
      expect(getTypeMultiplier('psychic', 'fighting')).toBe(2)
      expect(getTypeMultiplier('psychic', 'poison')).toBe(2)
    })
  })

  describe('not-very-effective matchups (0.5×)', () => {
    it('Fire → Water, Rock, Dragon', () => {
      expect(getTypeMultiplier('fire', 'water')).toBe(0.5)
      expect(getTypeMultiplier('fire', 'rock')).toBe(0.5)
      expect(getTypeMultiplier('fire', 'dragon')).toBe(0.5)
    })

    it('Normal → Rock', () => {
      expect(getTypeMultiplier('normal', 'rock')).toBe(0.5)
    })

    it('Electric → Electric, Grass, Dragon', () => {
      expect(getTypeMultiplier('electric', 'electric')).toBe(0.5)
      expect(getTypeMultiplier('electric', 'grass')).toBe(0.5)
      expect(getTypeMultiplier('electric', 'dragon')).toBe(0.5)
    })
  })

  describe('immune matchups (0×)', () => {
    it('Normal → Ghost', () => {
      expect(getTypeMultiplier('normal', 'ghost')).toBe(0)
    })

    it('Electric → Ground', () => {
      expect(getTypeMultiplier('electric', 'ground')).toBe(0)
    })

    it('Fighting → Ghost', () => {
      expect(getTypeMultiplier('fighting', 'ghost')).toBe(0)
    })

    it('Ground → Flying', () => {
      expect(getTypeMultiplier('ground', 'flying')).toBe(0)
    })

    it('Ghost → Normal', () => {
      expect(getTypeMultiplier('ghost', 'normal')).toBe(0)
    })
  })

  // ---- Gen-I exclusive quirks ----
  describe('Gen-I quirks (differ from Gen II+)', () => {
    it('Bug is 2× against Poison (nerfed to 0.5× in Gen II)', () => {
      expect(getTypeMultiplier('bug', 'poison')).toBe(2)
    })

    it('Poison is 2× against Bug (nerfed to 1× in Gen II)', () => {
      expect(getTypeMultiplier('poison', 'bug')).toBe(2)
    })

    it('Ghost is 2× against Psychic (intended; cartridge had a 0× glitch)', () => {
      expect(getTypeMultiplier('ghost', 'psychic')).toBe(2)
    })

    it('Bug is 2× against Psychic (unchanged from Gen II)', () => {
      expect(getTypeMultiplier('bug', 'psychic')).toBe(2)
    })
  })
})

// ---------------------------------------------------------------------------
// getEffectiveness — dual-type stacking
// ---------------------------------------------------------------------------
describe('getEffectiveness', () => {
  it('returns 1 against a single neutral type', () => {
    expect(getEffectiveness('fire', ['normal'])).toBe(1)
  })

  it('returns 2 against a single super-effective type', () => {
    expect(getEffectiveness('fire', ['grass'])).toBe(2)
  })

  it('returns 0.5 against a single not-very-effective type', () => {
    expect(getEffectiveness('fire', ['water'])).toBe(0.5)
  })

  it('stacks to 4× against dual super-effective types (Electric → Water+Flying)', () => {
    // Gyarados: Water/Flying — both take 2× from Electric → 2 × 2 = 4
    expect(getEffectiveness('electric', ['water', 'flying'])).toBe(4)
  })

  it('stacks to 0.25× when doubly resisted (Water → Water+Dragon)', () => {
    expect(getEffectiveness('water', ['water', 'dragon'])).toBe(0.25)
  })

  it('returns 0 if any defending type is immune (Normal → Ghost+Flying)', () => {
    // Normal is immune to Ghost; that immunity propagates through stacking
    expect(getEffectiveness('normal', ['ghost', 'flying'])).toBe(0)
  })

  it('returns 1 when 2× and 0.5× cancel each other (e.g. Fire → Fire+Grass)', () => {
    // Fire vs Fire: 0.5×; Fire vs Grass: 2× → product = 1
    expect(getEffectiveness('fire', ['fire', 'grass'])).toBe(1)
  })
})

// ---------------------------------------------------------------------------
// getEffectivenessTier
// ---------------------------------------------------------------------------
describe('getEffectivenessTier', () => {
  it('classifies 0 as immune', () => {
    expect(getEffectivenessTier(0)).toBe('immune')
  })

  it('classifies 0.25 as not-very-effective', () => {
    expect(getEffectivenessTier(0.25)).toBe('not-very-effective')
  })

  it('classifies 0.5 as not-very-effective', () => {
    expect(getEffectivenessTier(0.5)).toBe('not-very-effective')
  })

  it('classifies 1 as neutral', () => {
    expect(getEffectivenessTier(1)).toBe('neutral')
  })

  it('classifies 2 as super-effective', () => {
    expect(getEffectivenessTier(2)).toBe('super-effective')
  })

  it('classifies 4 as super-effective', () => {
    expect(getEffectivenessTier(4)).toBe('super-effective')
  })
})
