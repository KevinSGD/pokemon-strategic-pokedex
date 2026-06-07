/**
 * One-time data generator (build-time tool, NOT shipped to the browser).
 *
 * Fetches Generation-I (Kanto) base data from PokéAPI once and writes a fully
 * static `src/data/pokedex.data.ts`. The application itself makes NO runtime
 * API calls — it imports the committed, generated file.
 *
 * Run with:  node scripts/generate-pokedex.mjs
 */
import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/pokedex.data.ts')
const API = 'https://pokeapi.co/api/v2'
const COUNT = 151
const SPRITE_BASE =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork'

// Display-name fixes for the few non-trivial Kanto names.
const NAME_OVERRIDES = {
  'nidoran-f': 'Nidoran♀',
  'nidoran-m': 'Nidoran♂',
  'mr-mime': 'Mr. Mime',
  farfetchd: "Farfetch'd",
}

// Pokémon that gained Fairy/Steel typings in later generations: map back to
// their authentic Generation-I types.
const TYPE_OVERRIDES = {
  35: ['normal'], // Clefairy
  36: ['normal'], // Clefable
  39: ['normal'], // Jigglypuff
  40: ['normal'], // Wigglytuff
  81: ['electric'], // Magnemite
  82: ['electric'], // Magneton
  122: ['psychic'], // Mr. Mime
}

const GEN1_TYPES = new Set([
  'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison',
  'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon',
])

// Curated iconic damaging moves per type (ordered by priority). The move's type
// is the pool key. Powers reflect standard values.
const MOVE_POOLS = {
  normal: [['Body Slam', 85], ['Hyper Beam', 150], ['Slash', 70], ['Quick Attack', 40]],
  fire: [['Flamethrower', 90], ['Fire Blast', 110], ['Ember', 40]],
  water: [['Surf', 90], ['Hydro Pump', 110], ['Bubble Beam', 65]],
  electric: [['Thunderbolt', 90], ['Thunder', 110], ['Thunder Shock', 40]],
  grass: [['Razor Leaf', 55], ['Solar Beam', 120], ['Mega Drain', 40]],
  ice: [['Ice Beam', 90], ['Blizzard', 110], ['Aurora Beam', 65]],
  fighting: [['Submission', 80], ['Low Kick', 50], ['Double Kick', 30]],
  poison: [['Sludge', 65], ['Acid', 40], ['Smog', 20]],
  ground: [['Earthquake', 100], ['Dig', 80], ['Bone Club', 65]],
  flying: [['Drill Peck', 80], ['Wing Attack', 60], ['Sky Attack', 140]],
  psychic: [['Psychic', 90], ['Psybeam', 65], ['Confusion', 50]],
  bug: [['Pin Missile', 25], ['Twineedle', 25], ['Leech Life', 20]],
  rock: [['Rock Slide', 75], ['Rock Throw', 50]],
  ghost: [['Lick', 30], ['Night Shade', 60]],
  dragon: [['Dragon Rage', 40]],
}

// Near-universal Gen-I coverage (TM moves) used to round movesets out to four.
const FILLERS = [
  ['Body Slam', 85, 'normal'],
  ['Hyper Beam', 150, 'normal'],
  ['Quick Attack', 40, 'normal'],
  ['Slash', 70, 'normal'],
]

function formatName(apiName) {
  if (NAME_OVERRIDES[apiName]) return NAME_OVERRIDES[apiName]
  return apiName
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function buildMoves(types) {
  const picked = []
  const seen = new Set()
  const add = (name, type, power) => {
    const key = name.toLowerCase()
    if (!seen.has(key) && picked.length < 4) {
      seen.add(key)
      picked.push({ name, type, power })
    }
  }
  // Up to two STAB moves per type, then universal fillers.
  for (const type of types) {
    for (const [name, power] of (MOVE_POOLS[type] || []).slice(0, 2)) add(name, type, power)
  }
  for (const [name, power, type] of FILLERS) add(name, type, power)
  return picked.slice(0, 4)
}

async function fetchJson(url, tries = 3) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return await res.json()
    } catch (error) {
      if (attempt === tries) throw error
      await new Promise((r) => setTimeout(r, 400 * attempt))
    }
  }
}

async function fetchPokemon(id) {
  const data = await fetchJson(`${API}/pokemon/${id}`)
  const types =
    TYPE_OVERRIDES[id] ??
    data.types
      .slice()
      .sort((a, b) => a.slot - b.slot)
      .map((entry) => entry.type.name)
      .filter((type) => GEN1_TYPES.has(type))

  for (const type of types) {
    if (!GEN1_TYPES.has(type)) throw new Error(`Unknown type "${type}" for #${id}`)
  }
  if (types.length === 0) throw new Error(`No valid Gen-I types for #${id}`)

  const stat = Object.fromEntries(data.stats.map((s) => [s.stat.name, s.base_stat]))

  return {
    id,
    name: formatName(data.name),
    types,
    sprite: `${SPRITE_BASE}/${id}.png`,
    stats: {
      hp: stat.hp,
      attack: stat.attack,
      defense: stat.defense,
      spAttack: stat['special-attack'],
      spDefense: stat['special-defense'],
      speed: stat.speed,
    },
    moves: buildMoves(types),
  }
}

async function run() {
  console.log(`Fetching ${COUNT} Kanto Pokémon from PokéAPI…`)
  const ids = Array.from({ length: COUNT }, (_, i) => i + 1)
  const collected = []
  const BATCH = 15

  for (let i = 0; i < ids.length; i += BATCH) {
    const chunk = ids.slice(i, i + BATCH)
    const results = await Promise.all(chunk.map(fetchPokemon))
    collected.push(...results)
    process.stdout.write(`  ${Math.min(i + BATCH, ids.length)}/${ids.length}\r`)
  }

  collected.sort((a, b) => a.id - b.id)

  const entries = collected.map((p) => '  ' + JSON.stringify(p)).join(',\n')
  const file =
    `/**\n` +
    ` * AUTO-GENERATED by scripts/generate-pokedex.mjs — do not edit by hand.\n` +
    ` * Source: PokéAPI (one-time build-time fetch). The app makes NO runtime API calls.\n` +
    ` * Regenerate with: node scripts/generate-pokedex.mjs\n` +
    ` */\n` +
    `import type { Pokemon } from '@/types/pokemon'\n\n` +
    `export const KANTO_POKEDEX: Pokemon[] = [\n${entries},\n]\n`

  await writeFile(OUT, file, 'utf8')
  console.log(`\n✓ Wrote ${collected.length} Pokémon to ${OUT}`)
}

run().catch((error) => {
  console.error('\nGeneration failed:', error)
  process.exit(1)
})
