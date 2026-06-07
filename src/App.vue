<script setup lang="ts">
// Contenedor de la app: cabecera glassmórfica, salida de router animada, pie.
const currentYear = new Date().getFullYear()
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <!-- Cabecera -->
    <header class="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div
        class="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <RouterLink to="/" class="group flex items-center gap-2.5">
          <svg
            class="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:rotate-12"
            viewBox="0 0 64 64"
            aria-hidden="true"
          >
            <circle cx="32" cy="32" r="30" fill="#0f172a" stroke="#1e293b" stroke-width="2" />
            <path d="M2 32a30 30 0 0 1 60 0Z" fill="#ef4444" />
            <rect x="2" y="29" width="60" height="6" fill="#0f172a" />
            <circle cx="32" cy="32" r="9" fill="#0f172a" />
            <circle cx="32" cy="32" r="6" fill="#f8fafc" />
            <circle cx="32" cy="32" r="3" fill="#3b82f6" />
          </svg>
          <span class="font-mono text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
            Pokédex<span class="text-brand-400">Estratégica</span>
          </span>
        </RouterLink>

        <nav class="flex items-center gap-1" aria-label="Navegación principal">
          <RouterLink to="/pokedex" class="nav-link">Pokédex</RouterLink>
          <RouterLink to="/combat" class="nav-link">Simulador</RouterLink>
        </nav>
      </div>
    </header>

    <!-- Contenido principal -->
    <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <!-- Pie de página -->
    <footer class="border-t border-white/10 py-6">
      <div
        class="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6"
      >
        <p>
          Datos de
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noopener noreferrer"
            class="text-slate-400 underline-offset-2 transition-colors hover:text-brand-400 hover:underline"
            >PokéAPI</a
          >.
        </p>
        <p>&copy; {{ currentYear }} · Desarrollado con Vue 3 y Tailwind CSS</p>
      </div>
    </footer>
  </div>
</template>
