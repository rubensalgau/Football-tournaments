import { createRouter, createWebHashHistory } from "vue-router"
import LoginView from "./views/LoginView.vue"
import TournamentsView from "./views/TournamentsView.vue"
import NewTournamentView from "./views/NewTournamentView.vue"
import JoinView from "./views/JoinView.vue"
import TeamsView from "./views/TeamsView.vue"
import MatchesView from "./views/MatchesView.vue"

const router = createRouter({
  // Addresses with #, so a reload also works on GitHub Pages
  history: createWebHashHistory(),
  routes: [
    { path: "/", component: LoginView },
    { path: "/tournaments", component: TournamentsView },
    { path: "/tournaments/new", component: NewTournamentView },
    // With the link id at the end, or without it, to paste the link by hand
    { path: "/join/:linkId?", component: JoinView },
    { path: "/teams", component: TeamsView },
    { path: "/matches", component: MatchesView },
  ],
})

export default router
