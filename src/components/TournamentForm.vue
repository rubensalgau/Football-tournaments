<script setup>
import { ref } from "vue"
import { today } from "../dates.js"

const props = defineProps({ tournaments: Array })
const emit = defineEmits(["add", "cancel"])

const formats = [
  { name: "Campionat", text: "fiecare cu fiecare, clasament pe puncte" },
  { name: "Eliminatorii", text: "cine pierde iese, până la finală" },
]

const name = ref("")
const format = ref("Campionat")
const startDate = ref("")
const error = ref("")

const submit = function () {
  if (name.value === "") {
    error.value = "Scrie numele turneului."
    return
  }
  const sameName = props.tournaments.find(
    (tournament) => tournament.name.toLowerCase() === name.value.toLowerCase(),
  )
  if (sameName) {
    error.value = "Există deja un turneu cu acest nume."
    return
  }
  if (startDate.value === "") {
    error.value = "Alege data de început."
    return
  }
  if (startDate.value < today()) {
    error.value = "Data de început nu poate fi în trecut."
    return
  }
  emit("add", { name: name.value, format: format.value, startDate: startDate.value })
}
</script>

<template>
  <form class="max-w-md space-y-4 rounded-xl bg-white p-4 shadow" novalidate @submit.prevent="submit">
    <label class="block">
      Nume
      <input
        v-model.trim="name"
        placeholder="ex.: Cupa Orașului"
        class="mt-1 w-full rounded-lg border border-slate-400 px-3 py-2"
      />
    </label>

    <fieldset class="space-y-2">
      <legend class="mb-2">Format</legend>
      <label
        v-for="option of formats"
        :key="option.name"
        class="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
        :class="format === option.name ? 'border-brand bg-green-50' : 'border-slate-300'"
      >
        <input v-model="format" type="radio" :value="option.name" class="accent-brand" />
        <span>
          <span class="block font-semibold">{{ option.name }}</span>
          <span class="block text-sm text-slate-600">{{ option.text }}</span>
        </span>
      </label>
    </fieldset>

    <label class="block">
      Începe pe
      <input
        v-model="startDate"
        type="date"
        class="mt-1 w-full rounded-lg border border-slate-400 bg-white px-3 py-2"
      />
    </label>

    <p v-if="error" class="text-sm text-red-700">{{ error }}</p>

    <div class="grid grid-cols-2 gap-3">
      <!-- type="button": without it, this button would also send the form -->
      <button
        type="button"
        class="cursor-pointer rounded-lg border border-slate-400 py-2 font-semibold"
        @click="emit('cancel')"
      >
        Anulează
      </button>
      <button class="cursor-pointer rounded-lg bg-brand py-2 font-semibold text-white">Salvează</button>
    </div>
  </form>
</template>
