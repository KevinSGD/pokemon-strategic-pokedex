/**
 * Reactive wrapper around the pure damage formula.
 *
 * Inputs are refs; the outcome is a computed. Selecting a different attacker,
 * defender or move automatically recomputes the result — no manual wiring.
 */
import { computed, ref } from 'vue'

import type { Move, Pokemon } from '@/types/pokemon'
import { calculateDamage, type DamageOutcome } from '@/modules/combat/logic/damageFormula'

export function useDamageCalculator() {
  const attacker = ref<Pokemon | null>(null)
  const defender = ref<Pokemon | null>(null)
  const selectedMove = ref<Move | null>(null)

  const outcome = computed<DamageOutcome | null>(() => {
    if (!attacker.value || !defender.value || !selectedMove.value) return null
    return calculateDamage(attacker.value, defender.value, selectedMove.value)
  })

  /** Damage expressed as a percentage of the defender's HP (capped at 100). */
  const damagePercent = computed<number>(() => {
    if (!outcome.value || !defender.value) return 0
    return Math.min(100, Math.round((outcome.value.damage / defender.value.stats.hp) * 100))
  })

  const isKnockout = computed<boolean>(
    () => !!outcome.value && !!defender.value && outcome.value.damage >= defender.value.stats.hp,
  )

  function reset(): void {
    attacker.value = null
    defender.value = null
    selectedMove.value = null
  }

  return { attacker, defender, selectedMove, outcome, damagePercent, isKnockout, reset }
}
