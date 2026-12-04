import CategoryBadge from './CategoryBadge'
import { formatDate, formatINR } from '../utils/format'

function ExpenseTable({ expenses, onEdit, onDelete }) {
  return (
    <div className="card table-wrap">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Title</th>
            <th>Category</th>
            <th className="right">Amount</th>
            <th className="right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td className="cell-date">{formatDate(e.date)}</td>
              <td className="cell-title">
                <span>{e.title}</span>
                {e.note && <small className="note">{e.note}</small>}
              </td>
              <td className="cell-category">
                <CategoryBadge category={e.category} />
              </td>
              <td className="cell-amount right">{formatINR(e.amount)}</td>
              <td className="cell-actions right">
                <button className="btn btn-small" onClick={() => onEdit(e.id)}>
                  Edit
                </button>
                <button className="btn btn-small btn-danger" onClick={() => onDelete(e)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ExpenseTable
