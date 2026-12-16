<script setup>
defineProps({ team: Object, canEdit: Boolean })
const emit = defineEmits(["remove"])
</script>

<template>
  <li class="flex min-h-16 items-center justify-between gap-2 rounded-xl bg-white p-4 shadow">
    <span class="font-semibold"><i class="bi bi-shield-fill text-brand"></i> {{ team.name }}</span>
    <button
      v-if="canEdit"
      class="cursor-pointer rounded-lg border border-red-700 px-3 py-1 text-sm text-red-700"
      @click="emit('remove', team.id)"
    >
      <i class="bi bi-trash"></i> Șterge
    </button>
  </li>
</template>
