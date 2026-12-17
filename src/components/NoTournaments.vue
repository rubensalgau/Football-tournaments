<script setup>
defineProps({ role: String })
</script>

<template>
  <p v-if="role === 'organizer'">
    Nu ai niciun turneu.
    <RouterLink to="/tournaments/new" class="font-semibold text-brand underline">Creează unul</RouterLink>
  </p>
  <p v-else>
    Nu ai deschis niciun turneu.
    <RouterLink to="/join" class="font-semibold text-brand underline">Pune linkul primit de la organizator</RouterLink>
  </p>
</template>
