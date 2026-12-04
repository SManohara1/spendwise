import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { formatINR, formatMonth } from '../utils/format'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

function MonthlyChart({ monthKeys, totals, theme }) {
  const textColor = theme === 'dark' ? '#8b93a7' : '#6b7280'
  const gridColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'

  const data = {
    labels: monthKeys.map((key) => formatMonth(key, true)),
    datasets: [
      {
        label: 'Spent',
        data: totals,
        backgroundColor: '#0f9d76',
        borderRadius: 6,
        maxBarThickness: 42,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          title: (items) => formatMonth(monthKeys[items[0].dataIndex]),
          label: (ctx) => ` ${formatINR(ctx.parsed.y)}`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: textColor },
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: textColor,
          // shorter labels like 2k, 4k on the axis
          callback: (value) => (value >= 1000 ? `${value / 1000}k` : value),
        },
        grid: { color: gridColor },
      },
    },
  }

  return (
    <div className="chart-box">
      <Bar data={data} options={options} />
    </div>
  )
}

export default MonthlyChart
