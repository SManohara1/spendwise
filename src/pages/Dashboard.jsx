import { useState } from 'react'
import StatCard from '../components/StatCard'
import BudgetCard from '../components/BudgetCard'
import CategoryChart from '../components/CategoryChart'
import MonthlyChart from '../components/MonthlyChart'
import EmptyState from '../components/EmptyState'
import { currentMonthKey, formatINR, formatMonth } from '../utils/format'
import {
  getLastMonths,
  getMonthExpenses,
  getTopCategory,
  monthlyTotals,
  sumAmounts,
  totalsByCategory,
} from '../utils/stats'

function Dashboard({ store, theme }) {
  const { expenses, budget, setBudget, loadSampleData } = store
  const [chartRange, setChartRange] = useState('month')

  const monthKey = currentMonthKey()
  const thisMonth = getMonthExpenses(expenses, monthKey)
  const spentThisMonth = sumAmounts(thisMonth)
  const topCategory = getTopCategory(thisMonth)

  const lastSixMonths = getLastMonths(6)
  const categoryTotals = totalsByCategory(chartRange === 'month' ? thisMonth : expenses)

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Overview for {formatMonth(monthKey)}</p>
        </div>
      </div>

      {expenses.length === 0 && <EmptyState onLoadSample={loadSampleData} />}

      <div className="stats-grid">
        <StatCard label="This month" value={formatINR(spentThisMonth)} hint={`${thisMonth.length} expenses`} />
        <StatCard label="All time" value={formatINR(sumAmounts(expenses))} />
        <StatCard label="Number of expenses" value={expenses.length} />
        <StatCard
          label="Top category"
          value={topCategory ? topCategory.name : '-'}
          hint={topCategory ? `${formatINR(topCategory.amount)} this month` : 'No spending this month'}
        />
      </div>

      <BudgetCard budget={budget} spent={spentThisMonth} onSetBudget={setBudget} />

      <div className="charts-grid">
        <div className="card chart-card">
          <div className="card-head">
            <h2>By category</h2>
            <div className="segmented">
              <button className={chartRange === 'month' ? 'active' : ''} onClick={() => setChartRange('month')}>
                This month
              </button>
              <button className={chartRange === 'all' ? 'active' : ''} onClick={() => setChartRange('all')}>
                All time
              </button>
            </div>
          </div>
          <CategoryChart totals={categoryTotals} theme={theme} />
        </div>

        <div className="card chart-card">
          <div className="card-head">
            <h2>Last 6 months</h2>
          </div>
          <MonthlyChart monthKeys={lastSixMonths} totals={monthlyTotals(expenses, lastSixMonths)} theme={theme} />
        </div>
      </div>
    </>
  )
}

export default Dashboard
