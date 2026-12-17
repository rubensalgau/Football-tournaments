<script setup>
import { ref } from "vue"
import { formatDate } from "../dates.js"

const props = defineProps({ tournament: Object, teamCount: Number, canEdit: Boolean, link: String })
const emit = defineEmits(["remove"])

const message = ref("")

const copyLink = async function () {
  try {
    await navigator.clipboard.writeText(props.link)
    message.value = "Link copiat."
  } catch {
    message.value = "Browserul nu a permis copierea. Selectează linkul și copiază-l."
  }
}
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

    <div v-if="canEdit" class="mt-3 space-y-2 rounded-lg bg-slate-100 p-3 text-sm">
      <p class="break-all">Link: {{ link }}</p>
      <p>Cod pentru jucători: <strong>{{ tournament.code }}</strong></p>
      <button class="cursor-pointer font-semibold text-brand" @click="copyLink">
        <i class="bi bi-clipboard"></i> Copiază linkul
      </button>
      <p v-if="message">{{ message }}</p>
    </div>

    <button
      v-if="canEdit"
      class="mt-4 cursor-pointer rounded-lg border border-red-700 px-3 py-1 text-sm text-red-700"
      @click="emit('remove', tournament.id)"
    >
      <i class="bi bi-trash"></i> Șterge
    </button>
  </li>
</template>
