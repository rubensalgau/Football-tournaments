<script setup>
import TournamentCard from "../components/TournamentCard.vue"
import { role, tournaments, teams, players, matches, selectedId } from "../data.js"

const countTeams = function (tournamentId) {
  return teams.value.filter((team) => team.tournamentId === tournamentId).length
}

const removeTournament = function (id) {
  tournaments.value = tournaments.value.filter((tournament) => tournament.id !== id)
  // Its teams, players and matches would be left without a tournament
  teams.value = teams.value.filter((team) => team.tournamentId !== id)
  players.value = players.value.filter((player) => player.tournamentId !== id)
  matches.value = matches.value.filter((match) => match.tournamentId !== id)
  // The Teams and Matches screens must not point to a deleted tournament
  if (selectedId.value === id && tournaments.value.length > 0) {
    selectedId.value = tournaments.value[0].id
  }
}
</script>

<template>
  <div class="mb-4 flex items-center justify-between gap-4">
    <h1 class="text-2xl font-bold">Turnee</h1>
    <RouterLink
      v-if="role === 'organizer'"
      to="/tournaments/new"
      class="rounded-lg bg-brand px-4 py-2 font-semibold text-white"
    >
      <i class="bi bi-plus-lg"></i> Turneu nou
    </RouterLink>
  </div>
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
