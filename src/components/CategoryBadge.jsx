import { getCategoryColor } from '../utils/categories'

function CategoryBadge({ category }) {
  const color = getCategoryColor(category)
  return (
    <span className="badge" style={{ color, backgroundColor: color + '1f' }}>
      {category}
    </span>
  )
}

export default CategoryBadge
