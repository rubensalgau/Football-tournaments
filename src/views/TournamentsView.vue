<script setup>
import TournamentCard from "../components/TournamentCard.vue"
import { role, tournaments, teams, matches, selectedId } from "../data.js"

const countTeams = function (tournamentId) {
  return teams.value.filter((team) => team.tournamentId === tournamentId).length
}

const removeTournament = function (id) {
  tournaments.value = tournaments.value.filter((tournament) => tournament.id !== id)
  // Its teams and matches would be left without a tournament
  teams.value = teams.value.filter((team) => team.tournamentId !== id)
  matches.value = matches.value.filter((match) => match.tournamentId !== id)
  // The Teams and Matches screens must not point to a deleted tournament
  if (selectedId.value === id && tournaments.value.length > 0) {
    selectedId.value = tournaments.value[0].id
  }
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold">Turnee</h1>
  <p v-if="tournaments.length === 0">Nu există niciun turneu.</p>
  <ul v-else class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    <TournamentCard
      v-for="tournament of tournaments"
      :key="tournament.id"
      :tournament="tournament"
      :team-count="countTeams(tournament.id)"
      :can-edit="role === 'organizer'"
      @remove="removeTournament"
    />
  </ul>
</template>
