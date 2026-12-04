import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ExpenseForm from '../components/ExpenseForm'

// Used for both adding a new expense and editing an existing one (/edit/:id)
function AddExpense({ store }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')

  const isEditing = Boolean(id)
  const expense = isEditing ? store.getExpense(id) : null

  if (isEditing && !expense) {
    return (
      <div className="card empty-state">
        <h2>Expense not found</h2>
        <p className="muted">It may have been deleted.</p>
        <Link to="/history" className="btn btn-primary">
          Back to history
        </Link>
      </div>
    )
  }

  function handleAdd(data) {
    store.addExpense(data)
    setMessage(`Added "${data.title}"`)
  }

  function handleUpdate(data) {
    store.updateExpense(id, data)
    navigate('/history')
  }

  return (
    <div className="form-page">
      <div className="page-head">
        <div>
          <h1>{isEditing ? 'Edit Expense' : 'Add Expense'}</h1>
          <p className="muted">{isEditing ? 'Update the details and save.' : 'Fill in the details of what you spent.'}</p>
        </div>
      </div>

      {message && (
        <div className="alert-success">
          {message}. <Link to="/history">View history</Link>
        </div>
      )}

      {isEditing ? (
        <ExpenseForm
          key={id}
          initialValues={expense}
          submitLabel="Save changes"
          onSubmit={handleUpdate}
          onCancel={() => navigate('/history')}
        />
      ) : (
        <ExpenseForm submitLabel="Add expense" onSubmit={handleAdd} />
      )}
    </div>
  )
}

export default AddExpense
