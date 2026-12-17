<script setup>
import NoTournaments from "../components/NoTournaments.vue"
import TournamentSelect from "../components/TournamentSelect.vue"
import MatchForm from "../components/MatchForm.vue"
import MatchCard from "../components/MatchCard.vue"
import { role, teams, matches, selectedId, newId, myTournaments } from "../data.js"

const teamsOfTournament = function () {
  return teams.value.filter((team) => team.tournamentId === selectedId.value)
}

const matchesOfTournament = function () {
  return matches.value.filter((match) => match.tournamentId === selectedId.value)
}

const teamName = function (id) {
  return teams.value.find((team) => team.id === id).name
}

const selectTournament = function (id) {
  selectedId.value = id
}

const addMatch = function (match) {
  matches.value.push({
    id: newId(),
    tournamentId: selectedId.value,
    homeId: match.homeId,
    awayId: match.awayId,
    date: match.date,
    time: match.time,
    homeScore: null,
    awayScore: null,
  })
}

const saveScore = function (score) {
  const match = matches.value.find((match) => match.id === score.id)
  match.homeScore = score.homeScore
  match.awayScore = score.awayScore
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold">Meciuri</h1>
  <NoTournaments v-if="myTournaments().length === 0" :role="role" />
  <div v-else class="grid items-start gap-6 md:grid-cols-3">
    <div class="space-y-4">
      <TournamentSelect :tournaments="myTournaments()" :selected-id="selectedId" @select="selectTournament" />
      <!-- A new key makes a new, empty form when the tournament changes -->
      <MatchForm v-if="role === 'organizer'" :key="selectedId" :teams="teamsOfTournament()" @add="addMatch" />
    </div>
    <section class="md:col-span-2">
      <p v-if="matchesOfTournament().length === 0">Turneul nu are meciuri.</p>
      <ul v-else class="grid gap-3 lg:grid-cols-2">
        <MatchCard
          v-for="match of matchesOfTournament()"
          :key="match.id"
          :match="match"
          :home-name="teamName(match.homeId)"
          :away-name="teamName(match.awayId)"
          :can-edit="role === 'organizer'"
          @save="saveScore"
        />
      </ul>
    </section>
  </div>
</template>
