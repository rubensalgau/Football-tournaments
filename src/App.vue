<script setup>
import { useRoute, useRouter } from "vue-router"
import AppHeader from "./components/AppHeader.vue"
import { role, playerEmail } from "./data.js"

const route = useRoute()
const router = useRouter()

const logout = function () {
  role.value = "guest"
  playerEmail.value = ""
  router.push("/")
}
</script>

<template>
  <!-- The login screen, at "/", has no header -->
  <AppHeader v-if="route.path !== '/'" :role="role" @logout="logout" />
  <main class="mx-auto max-w-6xl p-4 pb-24 md:pb-8">
    <RouterView />
  </main>
</template>
