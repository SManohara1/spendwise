import useLocalStorage from './useLocalStorage'
import { getSampleExpenses } from '../utils/sampleData'

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// All expense data lives here so every page reads from the same place
export default function useExpenses() {
  const [expenses, setExpenses] = useLocalStorage('sw_expenses', [])
  const [budget, setBudget] = useLocalStorage('sw_budget', 0)

  function addExpense(data) {
    const expense = { ...data, id: makeId() }
    setExpenses((prev) => [expense, ...prev])
  }

  function updateExpense(id, data) {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)))
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
  }

  function getExpense(id) {
    return expenses.find((e) => e.id === id)
  }

  function loadSampleData() {
    const sample = getSampleExpenses().map((e) => ({ ...e, id: makeId() }))
    setExpenses(sample)
  }

  function clearAll() {
    setExpenses([])
  }

  return {
    expenses,
    budget,
    setBudget,
    addExpense,
    updateExpense,
    deleteExpense,
    getExpense,
    loadSampleData,
    clearAll,
  }
}
