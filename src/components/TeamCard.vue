<script setup>
defineProps({ team: Object, playerCount: Number, canEdit: Boolean, canJoin: Boolean, isMine: Boolean })
const emit = defineEmits(["remove", "join", "leave"])
</script>

<template>
  <li class="flex min-h-16 items-center justify-between gap-2 rounded-xl bg-white p-4 shadow">
    <div>
      <p class="font-semibold"><i class="bi bi-shield-fill text-brand"></i> {{ team.name }}</p>
      <p class="text-sm text-slate-600">Jucători: {{ playerCount }}</p>
      <p v-if="isMine" class="text-sm font-semibold text-brand">Echipa ta</p>
    </div>
    <button
      v-if="canEdit"
      class="cursor-pointer rounded-lg border border-red-700 px-3 py-1 text-sm text-red-700"
      @click="emit('remove', team.id)"
    >
      <i class="bi bi-trash"></i> Șterge
    </button>
    <button
      v-if="canJoin"
      class="cursor-pointer rounded-lg bg-brand px-3 py-1 text-sm font-semibold text-white"
      @click="emit('join', team.id)"
    >
      Înscrie-te
    </button>
    <button
      v-if="isMine"
      class="cursor-pointer rounded-lg border border-slate-400 px-3 py-1 text-sm"
      @click="emit('leave')"
    >
      Părăsește
    </button>
  </li>
</template>
