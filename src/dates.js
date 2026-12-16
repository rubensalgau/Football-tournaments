// Dates are kept as text, "2027-03-01": the format of <input type="date">.
// In this format, a < b also means that a is earlier than b.

export const formatDate = function (date) {
  return new Date(date + "T00:00").toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })
}

// The Swedish format is exactly year-month-day
export const today = function () {
  return new Date().toLocaleDateString("sv-SE")
}
