import { Link } from 'react-router-dom'

function EmptyState({ onLoadSample }) {
  return (
    <div className="card empty-state">
      <h2>No expenses yet</h2>
      <p className="muted">Add your first expense, or load some sample data to see how the app works.</p>
      <div className="empty-actions">
        <Link to="/add" className="btn btn-primary">
          Add expense
        </Link>
        <button className="btn" onClick={onLoadSample}>
          Load sample data
        </button>
      </div>
    </div>
  )
}

export default EmptyState
