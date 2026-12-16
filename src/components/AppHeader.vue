<script setup>
defineProps({ role: String })
const emit = defineEmits(["logout"])

const roleNames = { organizer: "Organizator", player: "Jucător", guest: "Vizitator" }
</script>

<template>
  <header class="flex items-center justify-between gap-4 border-b border-slate-300 bg-white px-4 py-3">
    <p class="font-semibold text-brand"><i class="bi bi-trophy-fill"></i> Football Tournaments</p>

    <!-- On the phone the menu is at the bottom of the screen; from 768 px it is in the header -->
    <nav
      class="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-slate-300 bg-white py-4 md:static md:flex-1 md:justify-start md:gap-8 md:border-0 md:py-0 md:pl-8"
    >
      <RouterLink to="/tournaments" active-class="font-semibold text-brand">Turnee</RouterLink>
      <RouterLink to="/teams" active-class="font-semibold text-brand">Echipe</RouterLink>
      <RouterLink to="/matches" active-class="font-semibold text-brand">Meciuri</RouterLink>
    </nav>

    <div class="flex items-center gap-3 text-sm">
      <span class="text-slate-600">{{ roleNames[role] }}</span>
      <button class="cursor-pointer font-semibold hover:text-brand" @click="emit('logout')">Ieși</button>
    </div>
  </header>
</template>
