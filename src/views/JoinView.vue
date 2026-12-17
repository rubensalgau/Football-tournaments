<script setup>
import { useRoute, useRouter } from "vue-router"
import JoinForm from "../components/JoinForm.vue"
import { role, userEmail, tournaments, opened, selectedId, myTournaments } from "../data.js"

const route = useRoute()
const router = useRouter()

const openTournament = function (id) {
  // Opening the same tournament twice must not put it in the list twice
  const already = myTournaments().find((tournament) => tournament.id === id)
  if (!already) {
    opened.value.push({ email: userEmail.value, tournamentId: id })
  }
  selectedId.value = id
  // A player comes to join a team, a guest to look
  router.push(role.value === "player" ? "/teams" : "/tournaments")
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold">Deschide un turneu</h1>
  <p v-if="role === 'organizer'">Ca organizator, vezi doar turneele create de tine.</p>
  <template v-else>
    <!-- A new key makes a new form when another link is opened -->
    <JoinForm
      :key="route.params.linkId"
      :tournaments="tournaments"
      :needs-code="role === 'player'"
      :start-link="route.params.linkId || ''"
      @open="openTournament"
    />
    <p v-if="role === 'guest'" class="mt-4 text-sm text-slate-600">
      Ești vizitator. Ca să te înscrii într-o echipă,
      <RouterLink to="/" class="font-semibold text-brand underline">intră în contul de jucător</RouterLink>
      și pune din nou linkul.
    </p>
  </template>
</template>
