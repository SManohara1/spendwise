import { todayString } from './format'

// Wraps a value in quotes if it has a comma, quote or new line
function escapeCell(value) {
  const text = String(value ?? '')
  if (/[",\n]/.test(text)) {
    return '"' + text.replace(/"/g, '""') + '"'
  }
  return text
}

export function exportToCSV(expenses) {
  const header = ['Date', 'Title', 'Category', 'Amount (INR)', 'Note']
  const rows = expenses.map((e) => [e.date, e.title, e.category, e.amount, e.note || ''])

  const csv = [header, ...rows].map((row) => row.map(escapeCell).join(',')).join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `spendwise-expenses-${todayString()}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
