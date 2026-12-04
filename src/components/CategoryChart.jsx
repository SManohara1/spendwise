import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { getCategoryColor } from '../utils/categories'
import { formatINR } from '../utils/format'

ChartJS.register(ArcElement, Tooltip, Legend)

function CategoryChart({ totals, theme }) {
  const labels = Object.keys(totals)

  if (labels.length === 0) {
    return <p className="chart-empty muted">No expenses for this period yet.</p>
  }

  const data = {
    labels,
    datasets: [
      {
        data: Object.values(totals),
        backgroundColor: labels.map(getCategoryColor),
        borderColor: theme === 'dark' ? '#161b22' : '#ffffff',
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#c9d1d9' : '#374151',
          boxWidth: 12,
          padding: 12,
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${formatINR(ctx.parsed)}`,
        },
      },
    },
  }

  return (
    <div className="chart-box">
      <Doughnut data={data} options={options} />
    </div>
  )
}

export default CategoryChart
