<script setup>
import { useRouter } from "vue-router"
import TournamentForm from "../components/TournamentForm.vue"
import { role, userEmail, tournaments, selectedId, myTournaments, newId } from "../data.js"

const router = useRouter()

// Eight random letters and digits, so the link cannot be guessed from another one
const newLinkId = function () {
  return Math.random().toString(36).slice(2, 10)
}

// From 1000 to 9999
const newCode = function () {
  return String(Math.floor(1000 + Math.random() * 9000))
}

const addTournament = function (tournament) {
  const id = newId()
  tournaments.value.push({
    id: id,
    ownerEmail: userEmail.value,
    name: tournament.name,
    format: tournament.format,
    startDate: tournament.startDate,
    state: "urmează",
    linkId: newLinkId(),
    code: newCode(),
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
    :tournaments="myTournaments()"
    @add="addTournament"
    @cancel="cancel"
  />
  <p v-else>Doar organizatorul poate adăuga un turneu.</p>
</template>
