import { useState } from 'react'
import { CATEGORY_NAMES } from '../utils/categories'
import { todayString } from '../utils/format'

const EMPTY_FORM = {
  title: '',
  amount: '',
  category: 'Food',
  date: todayString(),
  note: '',
}

function validate(form) {
  const errors = {}
  if (!form.title.trim()) {
    errors.title = 'Title is required'
  }
  const amount = Number(form.amount)
  if (form.amount === '' || isNaN(amount) || amount <= 0) {
    errors.amount = 'Amount must be greater than 0'
  }
  if (!form.date) {
    errors.date = 'Please pick a date'
  }
  return errors
}

function ExpenseForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(() =>
    initialValues ? { ...initialValues, amount: String(initialValues.amount) } : { ...EMPTY_FORM, date: todayString() }
  )
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // clear the error for this field once the user starts fixing it
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }

    onSubmit({
      title: form.title.trim(),
      amount: Math.round(Number(form.amount) * 100) / 100,
      category: form.category,
      date: form.date,
      note: form.note.trim(),
    })

    // only reset when adding, the edit page navigates away
    if (!initialValues) {
      setForm({ ...EMPTY_FORM, category: form.category, date: form.date })
    }
  }

  return (
    <form className="card expense-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. Lunch, Bus ticket"
          maxLength={60}
          value={form.title}
          onChange={handleChange}
          className={errors.title ? 'invalid' : ''}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <div className={`input-prefix ${errors.amount ? 'invalid' : ''}`}>
            <span>&#8377;</span>
            <input
              id="amount"
              name="amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              placeholder="0"
              value={form.amount}
              onChange={handleChange}
            />
          </div>
          {errors.amount && <p className="field-error">{errors.amount}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}>
            {CATEGORY_NAMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="date">Date</label>
        <input
          id="date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className={errors.date ? 'invalid' : ''}
        />
        {errors.date && <p className="field-error">{errors.date}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="note">
          Note <span className="optional">(optional)</span>
        </label>
        <textarea
          id="note"
          name="note"
          rows="3"
          maxLength={200}
          placeholder="Any extra details"
          value={form.note}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export default ExpenseForm
