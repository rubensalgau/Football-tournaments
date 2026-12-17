import { ref } from "vue"

// The data shared by all screens. It lives in memory: a reload brings it back to this.
// There is no server yet.

// "organizer", "player" or "guest"
export const role = ref("guest")

// The e-mail of the account, or "" for a guest
export const userEmail = ref("")

// ownerEmail: the organizer who created it, the only one who can change it.
// linkId: the end of the link. code: what a player writes after the link.
export const tournaments = ref([
  {
    id: 1,
    ownerEmail: "organizator1@gmail.com",
    name: "Cupa Orașului",
    format: "Campionat",
    startDate: "2026-12-05",
    state: "în desfășurare",
    linkId: "orasului",
    code: "1234",
  },
  {
    id: 2,
    ownerEmail: "organizator1@gmail.com",
    name: "Cupa de Iarnă",
    format: "Eliminatorii",
    startDate: "2026-12-12",
    state: "în desfășurare",
    linkId: "iarna",
    code: "2345",
  },
  {
    id: 3,
    ownerEmail: "organizator2@gmail.com",
    name: "Liga Studenților",
    format: "Campionat",
    startDate: "2027-03-01",
    state: "urmează",
    linkId: "studenti",
    code: "3456",
  },
])

// The tournaments opened with a link: { email, tournamentId }. A guest has the e-mail "".
export const opened = ref([])

// An organizer sees the tournaments they created; a player or a guest, the ones they opened
export const myTournaments = function () {
  if (role.value === "organizer") {
    return tournaments.value.filter((tournament) => tournament.ownerEmail === userEmail.value)
  }
  return tournaments.value.filter((tournament) =>
    opened.value.find((item) => item.email === userEmail.value && item.tournamentId === tournament.id),
  )
}

// The tournament picked on the Teams and Matches screens
export const selectedId = ref(null)

// After a login or a deletion, the old selection may be a tournament this user cannot see
export const selectFirst = function () {
  const list = myTournaments()
  selectedId.value = list.length > 0 ? list[0].id : null
}

export const teams = ref([
  { id: 11, tournamentId: 1, name: "Unirea" },
  { id: 12, tournamentId: 1, name: "Victoria" },
  { id: 13, tournamentId: 1, name: "Speranța" },
  { id: 14, tournamentId: 1, name: "Voința" },
  { id: 21, tournamentId: 2, name: "Unirea" },
  { id: 22, tournamentId: 2, name: "Voința" },
  { id: 23, tournamentId: 2, name: "Victoria" },
  { id: 24, tournamentId: 2, name: "Speranța" },
  { id: 31, tournamentId: 3, name: "Informatică" },
  { id: 32, tournamentId: 3, name: "Teologie" },
  { id: 33, tournamentId: 3, name: "Management" },
  { id: 34, tournamentId: 3, name: "Muzică" },
])

// One object for each player in a team: { email, tournamentId, teamId }
export const players = ref([])

// A score of null means that the match has not been played
export const matches = ref([
  { id: 101, tournamentId: 1, homeId: 11, awayId: 14, date: "2026-12-05", time: "18:00", homeScore: 2, awayScore: 1 },
  { id: 102, tournamentId: 1, homeId: 13, awayId: 12, date: "2026-12-19", time: "18:00", homeScore: null, awayScore: null },
  { id: 103, tournamentId: 1, homeId: 12, awayId: 14, date: "2026-12-20", time: "18:00", homeScore: null, awayScore: null },
  { id: 104, tournamentId: 1, homeId: 11, awayId: 13, date: "2027-01-09", time: "18:00", homeScore: null, awayScore: null },
  { id: 201, tournamentId: 2, homeId: 21, awayId: 22, date: "2026-12-12", time: "10:00", homeScore: 3, awayScore: 1 },
  { id: 202, tournamentId: 2, homeId: 23, awayId: 24, date: "2026-12-12", time: "12:00", homeScore: 0, awayScore: 2 },
])

// Ids for what the organizer adds. It stays here, not in a screen:
// a screen is created again at every visit and would start from the same number.
let nextId = 1000
export const newId = function () {
  nextId = nextId + 1
  return nextId
}
