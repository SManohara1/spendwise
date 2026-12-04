import { getMonthKey } from './format'

// Applies the History page filters and sorting
export function filterExpenses(expenses, { search, category, month, sortBy }) {
  const query = search.trim().toLowerCase()

  const result = expenses.filter((e) => {
    if (query && !e.title.toLowerCase().includes(query)) return false
    if (category !== 'All' && e.category !== category) return false
    if (month !== 'All' && getMonthKey(e.date) !== month) return false
    return true
  })

  result.sort((a, b) => {
    switch (sortBy) {
      case 'date-asc':
        return a.date.localeCompare(b.date)
      case 'amount-desc':
        return b.amount - a.amount
      case 'amount-asc':
        return a.amount - b.amount
      default:
        return b.date.localeCompare(a.date)
    }
  })

  return result
}

// Unique months that have at least one expense, newest first
export function getAvailableMonths(expenses) {
  const months = new Set(expenses.map((e) => getMonthKey(e.date)))
  return Array.from(months).sort().reverse()
}
