<script setup>
import NoTournaments from "../components/NoTournaments.vue"
import TournamentCard from "../components/TournamentCard.vue"
import { role, tournaments, opened, teams, players, matches, selectedId, myTournaments, selectFirst } from "../data.js"

const countTeams = function (tournamentId) {
  return teams.value.filter((team) => team.tournamentId === tournamentId).length
}

// The whole address of the app, with the link of the tournament at the end
const linkOf = function (tournament) {
  return window.location.origin + window.location.pathname + "#/join/" + tournament.linkId
}

const removeTournament = function (id) {
  tournaments.value = tournaments.value.filter((tournament) => tournament.id !== id)
  // Its teams, players and matches would be left without a tournament
  teams.value = teams.value.filter((team) => team.tournamentId !== id)
  players.value = players.value.filter((player) => player.tournamentId !== id)
  matches.value = matches.value.filter((match) => match.tournamentId !== id)
  opened.value = opened.value.filter((item) => item.tournamentId !== id)
  // The Teams and Matches screens must not point to a deleted tournament
  if (selectedId.value === id) {
    selectFirst()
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
    <RouterLink v-else to="/join" class="rounded-lg bg-brand px-4 py-2 font-semibold text-white">
      <i class="bi bi-link-45deg"></i> Am un link
    </RouterLink>
  </div>
  <NoTournaments v-if="myTournaments().length === 0" :role="role" />
  <ul v-else class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    <TournamentCard
      v-for="tournament of myTournaments()"
      :key="tournament.id"
      :tournament="tournament"
      :team-count="countTeams(tournament.id)"
      :link="linkOf(tournament)"
      :can-edit="role === 'organizer'"
      @remove="removeTournament"
    />
  </ul>
</template>
