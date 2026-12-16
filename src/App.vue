<script setup></script>

<template>
  <header class="flex flex-wrap items-center gap-4 border-b border-slate-300 bg-slate-100 px-4 py-4">
    <p class="font-semibold text-brand"><i class="bi bi-trophy-fill"></i> Football Tournaments</p>
    <nav class="flex gap-4">
      <RouterLink to="/tournaments">Turnee</RouterLink>
      <RouterLink to="/teams">Echipe</RouterLink>
      <RouterLink to="/matches">Meciuri</RouterLink>
    </nav>
  </header>
  <main class="mx-auto max-w-6xl p-4">
    <RouterView />
  </main>
</template>
