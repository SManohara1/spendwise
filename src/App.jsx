import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AddExpense from './pages/AddExpense'
import History from './pages/History'
import useExpenses from './hooks/useExpenses'
import useLocalStorage from './hooks/useLocalStorage'

function App() {
  const [theme, setTheme] = useLocalStorage('sw_theme', 'light')
  const store = useExpenses()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard store={store} theme={theme} />} />
          <Route path="/add" element={<AddExpense store={store} />} />
          <Route path="/edit/:id" element={<AddExpense store={store} />} />
          <Route path="/history" element={<History store={store} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">SpendWise &middot; your data stays in this browser</div>
      </footer>
    </>
  )
}

export default App
