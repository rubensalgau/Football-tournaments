<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import { accounts } from "../accounts.js"
import { role, userEmail, selectFirst } from "../data.js"

const router = useRouter()

const options = [
  { value: "organizer", name: "Organizator", text: "adaug și modific" },
  { value: "player", name: "Jucător", text: "văd echipele și meciurile" },
  { value: "guest", name: "Vizitator", text: "doar privesc, fără cont" },
]

const selectedRole = ref("organizer")
const email = ref("")
const password = ref("")
const showPassword = ref(false)
const error = ref("")

const login = function () {
  if (selectedRole.value === "guest") {
    enter("guest", "")
    return
  }
  if (!email.value.includes("@")) {
    error.value = "Adresa nu pare un e-mail."
    return
  }
  // Capitals do not matter in the e-mail, but they do in the password
  const account = accounts.find(
    (account) => account.email === email.value.toLowerCase() && account.password === password.value,
  )
  if (!account) {
    error.value = "E-mailul sau parola este greșită."
    return
  }
  if (account.role !== selectedRole.value) {
    error.value = "Contul are alt rol. Alege rolul potrivit."
    return
  }
  enter(account.role, account.email)
}

const enter = function (newRole, newEmail) {
  role.value = newRole
  userEmail.value = newEmail
  selectFirst()
  router.push("/tournaments")
}
</script>

<template>
  <form
    novalidate
    class="mx-auto mt-4 max-w-md space-y-4 rounded-2xl bg-white p-6 shadow md:mt-12"
    @submit.prevent="login"
  >
    <h1 class="text-center text-2xl font-bold text-brand">
      <i class="bi bi-trophy-fill"></i> Football Tournaments
    </h1>

    <fieldset class="space-y-2">
      <legend class="mb-2">Intru ca:</legend>
      <label
        v-for="option of options"
        :key="option.value"
        class="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
        :class="selectedRole === option.value ? 'border-brand bg-green-50' : 'border-slate-300'"
      >
        <input v-model="selectedRole" type="radio" :value="option.value" class="accent-brand" @change="error = ''" />
        <span>
          <span class="block font-semibold">{{ option.name }}</span>
          <span class="block text-sm text-slate-600">{{ option.text }}</span>
        </span>
      </label>
    </fieldset>

    <div v-if="selectedRole !== 'guest'" class="space-y-4">
      <label class="block">
        E-mail
        <input
          v-model.trim="email"
          type="email"
          placeholder="ana@exemplu.ro"
          class="mt-1 w-full rounded-lg border border-slate-400 px-3 py-2"
        />
      </label>
      <div>
        <label for="password">Parolă</label>
        <div class="relative mt-1">
          <input
            id="password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            class="w-full rounded-lg border border-slate-400 py-2 pr-12 pl-3"
          />
          <button
            type="button"
            class="absolute inset-y-0 right-0 w-12 cursor-pointer text-slate-600"
            :aria-label="showPassword ? 'Ascunde parola' : 'Arată parola'"
            @click="showPassword = !showPassword"
          >
            <i class="bi" :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"></i>
          </button>
        </div>
      </div>
    </div>

    <p v-if="error" class="text-sm text-red-700">{{ error }}</p>
    <button class="w-full cursor-pointer rounded-lg bg-brand py-2 font-semibold text-white">Intră</button>
  </form>
</template>
