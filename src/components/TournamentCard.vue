<script setup>
import { formatDate } from "../dates.js"

defineProps({ tournament: Object, teamCount: Number, canEdit: Boolean })
const emit = defineEmits(["remove"])
</script>

<template>
  <li class="rounded-xl bg-white p-4 shadow">
    <div class="flex items-start justify-between gap-2">
      <h2 class="text-lg font-semibold">{{ tournament.name }}</h2>
      <span
        class="rounded-full px-3 py-1 text-xs font-semibold"
        :class="tournament.format === 'Campionat' ? 'bg-green-100 text-green-900' : 'bg-amber-100 text-amber-900'"
      >
        {{ tournament.format }}
      </span>
    </div>
    <p class="mt-1 text-sm text-slate-600">Echipe: {{ teamCount }} · {{ tournament.state }}</p>
    <p class="text-sm text-slate-600">Începe pe {{ formatDate(tournament.startDate) }}</p>
    <button
      v-if="canEdit"
      class="mt-4 cursor-pointer rounded-lg border border-red-700 px-3 py-1 text-sm text-red-700"
      @click="emit('remove', tournament.id)"
    >
      <i class="bi bi-trash"></i> Șterge
    </button>
  </li>
</template>
