<script setup>
import { ref } from "vue"

const props = defineProps({ tournaments: Array, needsCode: Boolean, startLink: String })
const emit = defineEmits(["open"])

const link = ref(props.startLink)
const code = ref("")
const error = ref("")
// The tournament found from the link, while the player still has to write the code
const found = ref(null)

const checkLink = function () {
  // What comes after the last "/" is the link id
  const linkId = link.value.split("/").pop()
  const tournament = props.tournaments.find((tournament) => tournament.linkId === linkId)
  if (!tournament) {
    error.value = "Linkul nu duce la niciun turneu."
    return
  }
  error.value = ""
  if (props.needsCode) {
    found.value = tournament
  } else {
    emit("open", tournament.id)
  }
}

const checkCode = function () {
  if (code.value !== found.value.code) {
    error.value = "Codul este greșit."
    return
  }
  emit("open", found.value.id)
}
</script>

<template>
  <form v-if="!found" class="max-w-md space-y-4 rounded-xl bg-white p-4 shadow" @submit.prevent="checkLink">
    <label class="block">
      Linkul turneului
      <input v-model.trim="link" class="mt-1 w-full rounded-lg border border-slate-400 px-3 py-2" />
    </label>
    <p v-if="error" class="text-sm text-red-700">{{ error }}</p>
    <button class="w-full cursor-pointer rounded-lg bg-brand py-2 font-semibold text-white">
      {{ needsCode ? "Continuă" : "Deschide turneul" }}
    </button>
  </form>

  <form v-else class="max-w-md space-y-4 rounded-xl bg-white p-4 shadow" @submit.prevent="checkCode">
    <label class="block">
      Codul de 4 cifre
      <input
        v-model.trim="code"
        inputmode="numeric"
        maxlength="4"
        class="mt-1 w-full rounded-lg border border-slate-400 px-3 py-2"
      />
    </label>
    <p v-if="error" class="text-sm text-red-700">{{ error }}</p>
    <button class="w-full cursor-pointer rounded-lg bg-brand py-2 font-semibold text-white">Deschide turneul</button>
  </form>
</template>
