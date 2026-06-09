# ⚔️ Strategic Pokédex & Damage Simulator — Kanto Edition

> A **100% static, offline-first** Pokédex and Generation-I damage simulator built with **Vue 3**, **TypeScript** and **Tailwind CSS**. No backend, no runtime API calls — instant, deploy-anywhere, fail-proof.

<p align="center">
  <img alt="Vue" src="https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white">
  <img alt="Pinia" src="https://img.shields.io/badge/Pinia-2-ffd859?logo=vue.js&logoColor=black">
</p>

---

## 🇬🇧 English

### Overview

Explore the original 151 Kanto Pokémon and **simulate battle damage** entirely in the browser. All data lives in a **local, typed dataset** — there are no network requests at runtime, so the app loads instantly and never breaks on a flaky connection (ideal for continuous deployment to GitHub Pages, Netlify or Vercel).

Engineered as a **portfolio-grade** codebase: modular, fully typed, accessible, responsive (mobile-first) and resilient by design.

### ✨ Features

- **Reactive search** — keyboard-navigable autocomplete (↑/↓/Enter/Esc) over the local dataset, filtering by name, type or Dex number. No debounce needed: the data is local and filtering is instant.
- **Advanced stats panel** — base stats as progress bars whose colour shifts dynamically (red → amber → green). *(Phase 2)*
- **Static damage calculator** — pick an attacker, one of its moves and a defender; the engine applies the authentic **Generation-I type matrix** and a transparent formula, then shows the verdict (Super Effective ×2/×4, Not Very Effective, Immune). *(Phase 3)*
- **Premium dark mode** — deep slate/zinc canvas, glassmorphic cards, subtle motion, `prefers-reduced-motion` aware.

### 🧮 The combat model

```
damage = round( (attackerAttack / defenderDefense) * movePower * typeEffectiveness )
```

Type effectiveness uses the **15-type Generation-I chart** (no Dark/Steel/Fairy), multiplied across a dual-type defender (`2× · 2× = 4×`, `… · 0× = immune`). It faithfully reproduces the Gen-I quirks — e.g. **Bug and Poison are mutually super effective**.

### 🧱 Tech stack

| Layer            | Choice                                             |
| ---------------- | -------------------------------------------------- |
| Framework        | Vue 3 (Composition API, `<script setup>`)          |
| Language         | TypeScript (strict)                                |
| Build tool       | Vite                                               |
| Styling          | Tailwind CSS v4 (CSS-first `@theme` design tokens) |
| State management | Pinia (setup stores)                               |
| Routing          | Vue Router                                         |
| Data             | Local typed dataset (`src/data/pokemonData.ts`)    |
| Sprites          | Static images from the PokéAPI sprite repo (CDN)   |

### 🏛️ Frontend architecture

A **modular, feature-sliced** structure with strict separation of concerns: static data → pure logic → reactive composables → presentational components.

```
src/
├── assets/styles/         # Global CSS + Tailwind design tokens (@theme)
├── components/ui/          # Atomic, reusable UI (AppCard, StatBar, TypeBadge, spinners…)
├── data/
│   └── pokemonData.ts      # Static Kanto dataset + search helpers (single source of truth)
├── modules/
│   ├── pokedex/
│   │   ├── views/          #   PokedexView (route screen)
│   │   └── components/      #   PokemonSearch.vue, PokemonDetails.vue (Phase 2)
│   └── combat/
│       ├── views/          #   CombatView (route screen)
│       ├── composables/     #   useDamageCalculator (reactive brain)
│       └── logic/           #   pure functions: typeChart (Gen-I), damageFormula
├── store/                  # Pinia store (shared selection)
├── router/                 # Vue Router configuration
└── types/                  # Shared domain models (Pokemon, Move, BaseStats, PokemonType)
```

### 🚀 Getting started

> **Prerequisites:** Node.js **18.18+** (or 20+) and npm.

```bash
# 1. Clone
git clone <your-repository-url> pokedex-estrategica
cd pokedex-estrategica

# 2. Install dependencies
npm install

# 3. Start the dev server  ->  http://localhost:5173
npm run dev
```

No environment variables, no API keys — it just runs.

### 📜 Scripts

| Command             | Description                                     |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with HMR.             |
| `npm run build`     | Type-check (`vue-tsc`) and build for production. |
| `npm run preview`   | Preview the production build locally.           |
| `npm run typecheck` | Run the TypeScript type-checker.                |
| `npm run format`    | Format the codebase with Prettier.             |

### Deploy to Netlify

This project is ready for Netlify static hosting.

- Build command: `npm run build`
- Publish directory: `dist`
- SPA routing fallback is already configured in `netlify.toml`.
- Node version is pinned to `20` in `netlify.toml` for consistent builds.

Quick deploy steps:

1. Push this repository to GitHub.
2. In Netlify, click **Add new site** → **Import an existing project**.
3. Select your repository and keep the detected build settings.
4. Deploy.

After the first deploy, every push to your main branch triggers a new production build automatically.

### 🗺️ Roadmap

- [x] **Phase 1** — Static dataset + schema, Gen-I type matrix, damage formula, interactive search.
- [ ] **Phase 2** — Complete all 151, `PokemonDetails.vue` with animated stat bars.
- [ ] **Phase 3** — `DamageCalculator.vue` interactive attacker/move/defender selectors.
- [ ] **Phase 4** — Unit tests (Vitest), CI, deployment.

---

## 🇪🇸 Español

### Descripción

Explora los 151 Pokémon originales de Kanto y **simula el daño de combate** completamente en el navegador. Todos los datos viven en un **dataset local y tipado** — no hay peticiones de red en tiempo de ejecución, así que la app carga al instante y nunca falla por una conexión inestable (ideal para despliegue continuo en GitHub Pages, Netlify o Vercel).

Construida como un código **de nivel portafolio**: modular, totalmente tipado, accesible, responsivo (mobile-first) y resistente por diseño.

### ✨ Funcionalidades

- **Buscador reactivo** — autocompletado navegable por teclado (↑/↓/Enter/Esc) sobre el dataset local, filtrando por nombre, tipo o número de Pokédex. Sin debounce: los datos son locales y el filtrado es instantáneo.
- **Panel de estadísticas avanzado** — stats base como barras de progreso cuyo color cambia dinámicamente (rojo → amarillo → verde). *(Fase 2)*
- **Calculadora de daño estática** — eliges un atacante, uno de sus movimientos y un defensor; el motor aplica la **matriz de tipos de la 1.ª generación** y una fórmula transparente, y muestra el veredicto (Súper Efectivo ×2/×4, Poco Efectivo, Inmune). *(Fase 3)*
- **Dark mode premium** — fondo pizarra/zinc profundo, tarjetas con glassmorphism, micro-animaciones y respeto por `prefers-reduced-motion`.

### 🧮 El modelo de combate

```
daño = round( (Ataque del atacante / Defensa del defensor) * Potencia del movimiento * Efectividad )
```

La efectividad usa la **tabla de 15 tipos de la 1.ª generación** (sin Siniestro/Acero/Hada), multiplicada sobre un defensor de doble tipo (`2× · 2× = 4×`, `… · 0× = inmune`). Reproduce fielmente las rarezas de la 1.ª gen — p. ej. **Bicho y Veneno son mutuamente súper efectivos**.

### 🧱 Stack tecnológico

| Capa            | Elección                                            |
| --------------- | --------------------------------------------------- |
| Framework       | Vue 3 (Composition API, `<script setup>`)           |
| Lenguaje        | TypeScript (estricto)                               |
| Empaquetador    | Vite                                                |
| Estilos         | Tailwind CSS v4 (tokens de diseño con `@theme`)     |
| Estado global   | Pinia (setup stores)                                |
| Enrutado        | Vue Router                                          |
| Datos           | Dataset local tipado (`src/data/pokemonData.ts`)    |
| Sprites         | Imágenes estáticas del repo de sprites de PokéAPI   |

### 🏛️ Arquitectura del frontend

Estructura **modular por features** con separación estricta de responsabilidades: datos estáticos → lógica pura → composables reactivos → componentes de presentación. (Consulta el árbol de carpetas en la sección en inglés.)

### 🚀 Puesta en marcha

> **Requisitos:** Node.js **18.18+** (o 20+) y npm.

```bash
git clone <url-de-tu-repositorio> pokedex-estrategica
cd pokedex-estrategica
npm install
npm run dev   # -> http://localhost:5173
```

Sin variables de entorno ni claves de API: simplemente funciona.

---

## 📄 License

Released under the **MIT License**. Pokémon data and sprites are provided by [PokéAPI](https://pokeapi.co); Pokémon and Pokémon character names are trademarks of Nintendo / Game Freak / The Pokémon Company. This is a non-commercial fan project for educational and portfolio purposes.
