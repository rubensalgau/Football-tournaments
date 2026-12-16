<script setup>
import { ref } from "vue"
import TournamentSelect from "../components/TournamentSelect.vue"
import TeamForm from "../components/TeamForm.vue"
import TeamCard from "../components/TeamCard.vue"
import { role, tournaments, teams, matches, selectedId, newId } from "../data.js"

const error = ref("")

const teamsOfTournament = function () {
  return teams.value.filter((team) => team.tournamentId === selectedId.value)
}

const selectTournament = function (id) {
  selectedId.value = id
  error.value = ""
}

const addTeam = function (name) {
  teams.value.push({ id: newId(), tournamentId: selectedId.value, name: name })
  error.value = ""
}

const removeTeam = function (id) {
  const match = matches.value.find((match) => match.homeId === id || match.awayId === id)
  if (match) {
    error.value = "Echipa are meciuri și nu poate fi ștearsă."
    return
  }
  teams.value = teams.value.filter((team) => team.id !== id)
  error.value = ""
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold">Echipe</h1>
  <p v-if="tournaments.length === 0">Nu există niciun turneu.</p>
  <div v-else class="grid items-start gap-6 md:grid-cols-3">
    <div class="space-y-4">
      <TournamentSelect :tournaments="tournaments" :selected-id="selectedId" @select="selectTournament" />
      <!-- A new key makes a new, empty form when the tournament changes -->
      <TeamForm v-if="role === 'organizer'" :key="selectedId" :teams="teamsOfTournament()" @add="addTeam" />
    </div>
    <section class="space-y-4 md:col-span-2">
      <p v-if="error" class="text-sm text-red-700">{{ error }}</p>
      <p v-if="teamsOfTournament().length === 0">Turneul nu are echipe.</p>
      <ul v-else class="grid gap-3 lg:grid-cols-2">
        <TeamCard
          v-for="team of teamsOfTournament()"
          :key="team.id"
          :team="team"
          :can-edit="role === 'organizer'"
          @remove="removeTeam"
        />
      </ul>
    </section>
  </div>
</template>
