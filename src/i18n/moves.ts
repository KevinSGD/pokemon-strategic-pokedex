/**
 * Nombres oficiales de movimientos en español (set Gen-I).
 * Fuente: localización oficial de los juegos Pokémon (FR/LG en adelante).
 */
const MOVE_NAMES_ES: Record<string, string> = {
  // Normal
  'Body Slam':    'Golpe Cuerpo',
  'Hyper Beam':   'Hiperrayo',
  'Slash':        'Cuchillada',
  'Quick Attack': 'Ataque Rápido',
  // Fuego
  'Flamethrower': 'Lanzallamas',
  'Fire Blast':   'Llamarada',
  'Ember':        'Ascuas',
  // Agua
  'Surf':         'Surf',
  'Hydro Pump':   'Hidrobomba',
  'Bubble Beam':  'Pistola Burbuja',
  // Eléctrico
  'Thunderbolt':  'Rayo',
  'Thunder':      'Trueno',
  'Thunder Shock':'Impactrueno',
  // Planta
  'Razor Leaf':   'Hoja Afilada',
  'Solar Beam':   'Rayo Solar',
  'Mega Drain':   'Megaagotar',
  // Hielo
  'Ice Beam':     'Rayo Hielo',
  'Blizzard':     'Ventisca',
  'Aurora Beam':  'Rayo Aurora',
  // Lucha
  'Submission':   'Rendición',
  'Low Kick':     'Patada Baja',
  'Double Kick':  'Doble Patada',
  // Veneno
  'Sludge':       'Pantano',
  'Acid':         'Ácido',
  'Smog':         'Polución',
  // Tierra
  'Earthquake':   'Terremoto',
  'Dig':          'Excavar',
  'Bone Club':    'Porrazo',
  // Volador
  'Drill Peck':   'Picotazo',
  'Wing Attack':  'Ataque Ala',
  'Sky Attack':   'Ataque Aéreo',
  // Psíquico
  'Psychic':      'Psíquico',
  'Psybeam':      'Psicorrayo',
  'Confusion':    'Confusión',
  // Bicho
  'Pin Missile':  'Misil Aguja',
  'Twineedle':    'Biaguijón',
  'Leech Life':   'Chupavida',
  // Roca
  'Rock Slide':   'Avalancha',
  'Rock Throw':   'Lanzarrocas',
  // Fantasma
  'Lick':         'Lengüetazo',
  'Night Shade':  'Sombra Noche',
  // Dragón
  'Dragon Rage':  'Furia Dragón',
}

/** Devuelve el nombre en español del movimiento; si no existe, retorna el original. */
export function moveNameEs(name: string): string {
  return MOVE_NAMES_ES[name] ?? name
}
