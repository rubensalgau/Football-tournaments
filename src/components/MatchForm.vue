<script setup>
import { ref } from "vue"

defineProps({ teams: Array })
const emit = defineEmits(["add"])

const homeId = ref("")
const awayId = ref("")
const date = ref("")
const time = ref("")
const error = ref("")

const submit = function () {
  if (homeId.value === "" || awayId.value === "" || date.value === "" || time.value === "") {
    error.value = "Completează echipele, data și ora."
    return
  }
  if (homeId.value === awayId.value) {
    error.value = "Alege două echipe diferite."
    return
  }
  emit("add", { homeId: homeId.value, awayId: awayId.value, date: date.value, time: time.value })
  homeId.value = ""
  awayId.value = ""
  date.value = ""
  time.value = ""
  error.value = ""
}
</script>

<template>
  <form class="space-y-3 rounded-xl bg-white p-4 shadow" novalidate @submit.prevent="submit">
    <h2 class="text-lg font-semibold">Programează un meci</h2>
    <div class="grid grid-cols-2 gap-3 md:grid-cols-1 lg:grid-cols-2">
      <label class="block">
        Gazde
        <select v-model="homeId" class="mt-1 w-full rounded-lg border border-slate-400 bg-white px-2 py-2">
          <option value="">alege</option>
          <option v-for="team of teams" :key="team.id" :value="team.id">{{ team.name }}</option>
        </select>
      </label>
      <label class="block">
        Oaspeți
        <select v-model="awayId" class="mt-1 w-full rounded-lg border border-slate-400 bg-white px-2 py-2">
          <option value="">alege</option>
          <option v-for="team of teams" :key="team.id" :value="team.id">{{ team.name }}</option>
        </select>
      </label>
      <label class="block">
        Data
        <input v-model="date" type="date" class="mt-1 w-full rounded-lg border border-slate-400 bg-white px-2 py-2" />
      </label>
      <label class="block">
        Ora
        <input v-model="time" type="time" class="mt-1 w-full rounded-lg border border-slate-400 bg-white px-2 py-2" />
      </label>
    </div>
    <p v-if="error" class="text-sm text-red-700">{{ error }}</p>
    <button class="w-full cursor-pointer rounded-lg bg-brand py-2 font-semibold text-white">Programează</button>
  </form>
</template>
