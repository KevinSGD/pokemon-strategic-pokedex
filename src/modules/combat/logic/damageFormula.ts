/**
 * Static damage formula (Kanto Edition).
 *
 *   damage = round( (attackerAttack / defenderDefense) * movePower * typeEffectiveness )
 *
 * A deliberately simple, readable model for a portfolio simulator. It is a pure
 * function — no Vue, no side effects — so it is trivially unit-testable.
 */
import type { Move, Pokemon } from '@/types/pokemon'
import { getEffectiveness, getEffectivenessTier, type EffectivenessTier } from './typeChart'

export interface DamageOutcome {
  damage: number
  effectiveness: number
  tier: EffectivenessTier
}

export function calculateDamage(attacker: Pokemon, defender: Pokemon, move: Move): DamageOutcome {
  const effectiveness = getEffectiveness(move.type, defender.types)
  const defense = Math.max(1, defender.stats.defense) // guard against divide-by-zero
  const damage = Math.round((attacker.stats.attack / defense) * move.power * effectiveness)

  return {
    damage,
    effectiveness,
    tier: getEffectivenessTier(effectiveness),
  }
}
