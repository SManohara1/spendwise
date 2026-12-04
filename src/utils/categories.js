// Categories used in the form, filters and charts.
// Each one has a fixed color so the charts always look the same.
export const CATEGORIES = [
  { name: 'Food', color: '#f97316' },
  { name: 'Travel', color: '#3b82f6' },
  { name: 'Shopping', color: '#ec4899' },
  { name: 'Bills', color: '#eab308' },
  { name: 'Entertainment', color: '#8b5cf6' },
  { name: 'Health', color: '#10b981' },
  { name: 'Education', color: '#06b6d4' },
  { name: 'Other', color: '#94a3b8' },
]

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name)

export function getCategoryColor(name) {
  const found = CATEGORIES.find((c) => c.name === name)
  return found ? found.color : '#94a3b8'
}
