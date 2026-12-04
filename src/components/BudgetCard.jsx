import { useState } from 'react'
import { formatINR } from '../utils/format'

function BudgetCard({ budget, spent, onSetBudget }) {
  const [editing, setEditing] = useState(false)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  function startEditing() {
    setInput(budget ? String(budget) : '')
    setError('')
    setEditing(true)
  }

  function handleSave(e) {
    e.preventDefault()
    const value = Number(input)
    if (!input || isNaN(value) || value <= 0) {
      setError('Enter a budget greater than 0')
      return
    }
    onSetBudget(value)
    setEditing(false)
  }

  function handleRemove() {
    onSetBudget(0)
    setEditing(false)
  }

  if (editing || !budget) {
    return (
      <div className="card budget-card">
        <div className="card-head">
          <h2>Monthly budget</h2>
        </div>
        {!editing && !budget ? (
          <div className="budget-empty">
            <p className="muted">Set a budget to see how much you have left this month.</p>
            <button className="btn btn-primary" onClick={startEditing}>
              Set budget
            </button>
          </div>
        ) : (
          <form className="budget-form" onSubmit={handleSave}>
            <div className="input-prefix">
              <span>&#8377;</span>
              <input
                type="number"
                min="1"
                step="any"
                placeholder="e.g. 10000"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoFocus
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
            <button type="button" className="btn" onClick={() => setEditing(false)}>
              Cancel
            </button>
            {error && <p className="field-error">{error}</p>}
          </form>
        )}
      </div>
    )
  }

  const percent = (spent / budget) * 100
  const remaining = budget - spent
  const over = remaining < 0

  let barClass = 'ok'
  if (over) barClass = 'over'
  else if (percent >= 80) barClass = 'warn'

  return (
    <div className="card budget-card">
      <div className="card-head">
        <h2>Monthly budget</h2>
        <div className="card-actions">
          <button className="btn btn-small" onClick={startEditing}>
            Edit
          </button>
          <button className="btn btn-small" onClick={handleRemove}>
            Remove
          </button>
        </div>
      </div>

      <div className="budget-numbers">
        <div>
          <span className="stat-label">Spent</span>
          <strong>{formatINR(spent)}</strong>
        </div>
        <div>
          <span className="stat-label">Budget</span>
          <strong>{formatINR(budget)}</strong>
        </div>
        <div>
          <span className="stat-label">{over ? 'Over by' : 'Remaining'}</span>
          <strong className={over ? 'text-danger' : 'text-success'}>{formatINR(Math.abs(remaining))}</strong>
        </div>
      </div>

      <div className="progress" role="progressbar" aria-valuenow={Math.round(percent)} aria-valuemin="0" aria-valuemax="100">
        <div className={`progress-bar ${barClass}`} style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>
      <p className="muted small">
        {Math.round(percent)}% of your budget used{over && ' - you are over budget this month'}
      </p>
    </div>
  )
}

export default BudgetCard
