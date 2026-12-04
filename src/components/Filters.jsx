import { CATEGORY_NAMES } from '../utils/categories'
import { formatMonth } from '../utils/format'

function Filters({ filters, months, onChange }) {
  function update(e) {
    onChange({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <div className="card filters">
      <input
        type="search"
        name="search"
        placeholder="Search by title"
        value={filters.search}
        onChange={update}
        aria-label="Search by title"
      />
      <select name="category" value={filters.category} onChange={update} aria-label="Filter by category">
        <option value="All">All categories</option>
        {CATEGORY_NAMES.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
      <select name="month" value={filters.month} onChange={update} aria-label="Filter by month">
        <option value="All">All months</option>
        {months.map((key) => (
          <option key={key} value={key}>
            {formatMonth(key)}
          </option>
        ))}
      </select>
      <select name="sortBy" value={filters.sortBy} onChange={update} aria-label="Sort by">
        <option value="date-desc">Newest first</option>
        <option value="date-asc">Oldest first</option>
        <option value="amount-desc">Amount: high to low</option>
        <option value="amount-asc">Amount: low to high</option>
      </select>
    </div>
  )
}

export default Filters
