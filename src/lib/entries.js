// Shared helpers for every list page (Projects, Experience, Outside Academics).

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December']

// '2026-05-10' -> '10 May 2026'   '2026-05' -> 'May 2026'   '2026' -> '2026'
export function formatDate(date) {
  const [y, m, d] = date.split('-').map(Number)
  if (d) return `${d} ${MONTHS[m - 1]} ${y}`
  if (m) return `${MONTHS[m - 1]} ${y}`
  return String(y)
}

// Shows a single date, or a range if endDate is set ('present' is allowed).
export function formatDateRange(item) {
  if (!item.date) return 'Date TBC'
  if (!item.endDate) return formatDate(item.date)
  const end = item.endDate === 'present' ? 'Present' : formatDate(item.endDate)
  return `${formatDate(item.date)} – ${end}`
}

// order: 'newest' or 'oldest'. Items with no date keep their order at the bottom.
export function sortByDate(list, order) {
  const dated = list.filter((x) => x.date)
  const undated = list.filter((x) => !x.date)
  dated.sort((a, b) =>
    order === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date),
  )
  return [...dated, ...undated]
}

// Length between two dates, e.g. '2014-06' to '2023-06' -> '9 years',
// '2026-09-14' to '2027-02-12' -> '5 months'. Rounds to the nearest month.
export function formatDuration(start, end) {
  const [y1, m1, d1 = 1] = start.split('-').map(Number)
  const [y2, m2, d2 = 1] = end.split('-').map(Number)
  const months = Math.max(0, Math.round((y2 - y1) * 12 + (m2 - m1) + (d2 - d1) / 30))
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts = []
  if (years) parts.push(`${years} year${years > 1 ? 's' : ''}`)
  if (rest || !years) parts.push(`${rest} month${rest === 1 ? '' : 's'}`)
  return parts.join(' ')
}
