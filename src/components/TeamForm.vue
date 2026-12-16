<script setup>
import { ref } from "vue"

const props = defineProps({ teams: Array })
const emit = defineEmits(["add"])

const name = ref("")
const error = ref("")

const submit = function () {
  if (name.value === "") {
    error.value = "Scrie numele echipei."
    return
  }
  const sameName = props.teams.find((team) => team.name.toLowerCase() === name.value.toLowerCase())
  if (sameName) {
    error.value = "Există deja o echipă cu acest nume."
    return
  }
  emit("add", name.value)
  name.value = ""
  error.value = ""
}
</script>

<template>
  <form class="space-y-3 rounded-xl bg-white p-4 shadow" @submit.prevent="submit">
    <h2 class="text-lg font-semibold">Adaugă o echipă</h2>
    <label class="block">
      Numele echipei
      <input
        v-model.trim="name"
        placeholder="ex.: Unirea"
        class="mt-1 w-full rounded-lg border border-slate-400 px-3 py-2"
      />
    </label>
    <p v-if="error" class="text-sm text-red-700">{{ error }}</p>
    <button class="w-full cursor-pointer rounded-lg bg-brand py-2 font-semibold text-white">Adaugă</button>
  </form>
</template>
