<script setup>
import { ref } from "vue"
import NoTournaments from "../components/NoTournaments.vue"
import TournamentSelect from "../components/TournamentSelect.vue"
import TeamForm from "../components/TeamForm.vue"
import TeamCard from "../components/TeamCard.vue"
import { role, userEmail, teams, players, matches, selectedId, newId, myTournaments } from "../data.js"

const error = ref("")

const teamsOfTournament = function () {
  return teams.value.filter((team) => team.tournamentId === selectedId.value)
}

const countPlayers = function (teamId) {
  return players.value.filter((player) => player.teamId === teamId).length
}

// The logged in player's place in this tournament, or undefined if not in a team yet
const myPlace = function () {
  return players.value.find(
    (player) => player.email === userEmail.value && player.tournamentId === selectedId.value,
  )
}

const joinTeam = function (teamId) {
  players.value.push({ email: userEmail.value, tournamentId: selectedId.value, teamId: teamId })
}

const leaveTeam = function () {
  const place = myPlace()
  players.value = players.value.filter((player) => player !== place)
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
  players.value = players.value.filter((player) => player.teamId !== id)
  error.value = ""
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold">Echipe</h1>
  <NoTournaments v-if="myTournaments().length === 0" :role="role" />
  <div v-else class="grid items-start gap-6 md:grid-cols-3">
    <div class="space-y-4">
      <TournamentSelect :tournaments="myTournaments()" :selected-id="selectedId" @select="selectTournament" />
      <!-- A new key makes a new, empty form when the tournament changes -->
      <TeamForm v-if="role === 'organizer'" :key="selectedId" :teams="teamsOfTournament()" @add="addTeam" />
    </div>
    <section class="space-y-4 md:col-span-2">
      <p v-if="role === 'player'" class="text-sm text-slate-600">Ești conectat ca {{ userEmail }}.</p>
      <p v-if="error" class="text-sm text-red-700">{{ error }}</p>
      <p v-if="teamsOfTournament().length === 0">Turneul nu are echipe.</p>
      <ul v-else class="grid gap-3 lg:grid-cols-2">
        <TeamCard
          v-for="team of teamsOfTournament()"
          :key="team.id"
          :team="team"
          :player-count="countPlayers(team.id)"
          :can-edit="role === 'organizer'"
          :can-join="role === 'player' && !myPlace()"
          :is-mine="role === 'player' && myPlace()?.teamId === team.id"
          @remove="removeTeam"
          @join="joinTeam"
          @leave="leaveTeam"
        />
      </ul>
    </section>
  </div>
</template>
