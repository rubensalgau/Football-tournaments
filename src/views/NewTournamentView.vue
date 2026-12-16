<script setup>
import { useRouter } from "vue-router"
import TournamentForm from "../components/TournamentForm.vue"
import { role, tournaments, selectedId, newId } from "../data.js"

const router = useRouter()

const addTournament = function (tournament) {
  const id = newId()
  tournaments.value.push({
    id: id,
    name: tournament.name,
    format: tournament.format,
    startDate: tournament.startDate,
    state: "urmează",
  })
  // The next step is adding teams: the Teams screen opens on the new tournament
  selectedId.value = id
  router.push("/tournaments")
}

const cancel = function () {
  router.push("/tournaments")
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold">Turneu nou</h1>
  <TournamentForm
    v-if="role === 'organizer'"
    :tournaments="tournaments"
    @add="addTournament"
    @cancel="cancel"
  />
  <p v-else>Doar organizatorul poate adăuga un turneu.</p>
</template>
