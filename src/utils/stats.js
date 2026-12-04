import { CATEGORY_NAMES } from './categories'
import { currentMonthKey, getMonthKey } from './format'

export function sumAmounts(list) {
  return list.reduce((total, e) => total + Number(e.amount), 0)
}

export function getMonthExpenses(expenses, monthKey) {
  return expenses.filter((e) => getMonthKey(e.date) === monthKey)
}

// Returns { Food: 1200, Travel: 450, ... } with only the categories that have spending
export function totalsByCategory(expenses) {
  const totals = {}
  for (const name of CATEGORY_NAMES) {
    const sum = sumAmounts(expenses.filter((e) => e.category === name))
    if (sum > 0) totals[name] = sum
  }
  return totals
}

export function getTopCategory(expenses) {
  const totals = totalsByCategory(expenses)
  let top = null
  for (const [name, amount] of Object.entries(totals)) {
    if (!top || amount > top.amount) top = { name, amount }
  }
  return top
}

// Month keys for the last n months, oldest first, ending with the current month
export function getLastMonths(n) {
  const [year, month] = currentMonthKey().split('-').map(Number)
  const keys = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(year, month - 1 - i, 1)
    keys.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
  return keys
}

export function monthlyTotals(expenses, monthKeys) {
  return monthKeys.map((key) => sumAmounts(getMonthExpenses(expenses, key)))
}
