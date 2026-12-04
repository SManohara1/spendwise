const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatINR(amount) {
  return inrFormatter.format(amount || 0)
}

// Dates are stored as "YYYY-MM-DD" strings, so we avoid timezone problems
// by building them from the local date parts.
export function toDateString(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function todayString() {
  return toDateString(new Date())
}

// "2026-10-05" -> "05 Oct 2026"
export function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-')
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`
}

// "2026-10-05" -> "2026-10"
export function getMonthKey(dateStr) {
  return dateStr.slice(0, 7)
}

// "2026-10" -> "Oct 2026"
export function formatMonth(monthKey, short = false) {
  const [y, m] = monthKey.split('-')
  return short ? MONTHS[Number(m) - 1] : `${MONTHS[Number(m) - 1]} ${y}`
}

export function currentMonthKey() {
  return getMonthKey(todayString())
}
