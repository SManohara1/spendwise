import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Filters from '../components/Filters'
import ExpenseTable from '../components/ExpenseTable'
import EmptyState from '../components/EmptyState'
import { filterExpenses, getAvailableMonths } from '../utils/filter'
import { exportToCSV } from '../utils/csv'
import { formatINR } from '../utils/format'
import { sumAmounts } from '../utils/stats'

const DEFAULT_FILTERS = {
  search: '',
  category: 'All',
  month: 'All',
  sortBy: 'date-desc',
}

function History({ store }) {
  const { expenses, deleteExpense, loadSampleData, clearAll } = store
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const navigate = useNavigate()

  const visible = filterExpenses(expenses, filters)
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS)

  function handleDelete(expense) {
    if (window.confirm(`Delete "${expense.title}"?`)) {
      deleteExpense(expense.id)
    }
  }

  function handleClearAll() {
    if (window.confirm('Delete all expenses? This cannot be undone.')) {
      clearAll()
      setFilters(DEFAULT_FILTERS)
    }
  }

  if (expenses.length === 0) {
    return (
      <>
        <div className="page-head">
          <div>
            <h1>History</h1>
            <p className="muted">All your expenses in one place</p>
          </div>
        </div>
        <EmptyState onLoadSample={loadSampleData} />
      </>
    )
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>History</h1>
          <p className="muted">
            {visible.length} of {expenses.length} expenses &middot; Total {formatINR(sumAmounts(visible))}
          </p>
        </div>
        <div className="head-actions">
          <button className="btn" onClick={() => exportToCSV(visible)} disabled={visible.length === 0}>
            Export CSV
          </button>
          <button className="btn btn-danger" onClick={handleClearAll}>
            Clear all
          </button>
        </div>
      </div>

      <Filters filters={filters} months={getAvailableMonths(expenses)} onChange={setFilters} />

      {visible.length > 0 ? (
        <ExpenseTable expenses={visible} onEdit={(id) => navigate(`/edit/${id}`)} onDelete={handleDelete} />
      ) : (
        <div className="card empty-state">
          <p className="muted">No expenses match these filters.</p>
          {isFiltered && (
            <button className="btn" onClick={() => setFilters(DEFAULT_FILTERS)}>
              Reset filters
            </button>
          )}
        </div>
      )}
    </>
  )
}

export default History
