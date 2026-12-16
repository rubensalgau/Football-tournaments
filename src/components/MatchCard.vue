<script setup>
import { ref } from "vue"

const props = defineProps({ match: Object, homeName: String, awayName: String, canEdit: Boolean })
const emit = defineEmits(["save"])

// Copies for the fields: a component does not change its props.
// An empty field is "", the same as what v-model gives for an empty number field.
const home = ref(props.match.homeScore ?? "")
const away = ref(props.match.awayScore ?? "")
const error = ref("")

const isGoalCount = function (value) {
  return Number.isInteger(value) && value >= 0
}

const save = function () {
  if (!isGoalCount(home.value) || !isGoalCount(away.value)) {
    error.value = "Scorul are două numere întregi, de la 0 în sus."
    return
  }
  emit("save", { id: props.match.id, homeScore: home.value, awayScore: away.value })
  error.value = ""
}

const formatDate = function (date) {
  return new Date(date + "T00:00").toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })
}
</script>

<template>
  <li class="rounded-xl bg-white p-4 shadow">
    <div class="flex items-center justify-between gap-2 text-sm">
      <span class="text-slate-600">{{ formatDate(match.date) }}, {{ match.time }}</span>
      <span v-if="match.homeScore === null" class="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold">programat</span>
      <span v-else class="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-900">jucat</span>
    </div>

    <form v-if="canEdit" class="mt-3 space-y-2" novalidate @submit.prevent="save">
      <label class="flex items-center justify-between gap-3 font-semibold">
        {{ homeName }}
        <input v-model="home" type="number" min="0" class="w-16 rounded-lg border border-slate-400 px-2 py-1 text-center" />
      </label>
      <label class="flex items-center justify-between gap-3 font-semibold">
        {{ awayName }}
        <input v-model="away" type="number" min="0" class="w-16 rounded-lg border border-slate-400 px-2 py-1 text-center" />
      </label>
      <p v-if="error" class="text-sm text-red-700">{{ error }}</p>
      <button class="cursor-pointer rounded-lg border border-brand px-3 py-1 text-sm font-semibold text-brand">
        Salvează scorul
      </button>
    </form>

    <div v-else class="mt-3 space-y-2 font-semibold">
      <p class="flex justify-between">{{ homeName }} <span>{{ match.homeScore ?? "–" }}</span></p>
      <p class="flex justify-between">{{ awayName }} <span>{{ match.awayScore ?? "–" }}</span></p>
    </div>
  </li>
</template>
