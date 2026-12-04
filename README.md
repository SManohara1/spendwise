# SpendWise

SpendWise is a simple expense tracker built with React. You can add your daily expenses, set a monthly budget and see where your money goes with charts. It is a frontend-only project: there is no backend and no login, all data is saved in the browser using localStorage.

**Live demo:** https://spendwise.sites.tab.bot

![SpendWise screenshot](docs/screenshot.png)

## Features

- Add, edit and delete expenses (title, amount in INR, category, date and an optional note)
- Form validation: title is required and amount must be greater than 0
- 8 categories: Food, Travel, Shopping, Bills, Entertainment, Health, Education, Other
- Optional monthly budget with spent / remaining amounts and a progress bar that turns red when you go over budget
- Dashboard with total this month, total of all time, number of expenses and top category
- Doughnut chart of spending by category (this month or all time)
- Bar chart of spending in the last 6 months
- History page with search by title, filter by category and month, and sort by date or amount
- Export the expenses shown in History to a CSV file
- Data is saved in localStorage, so it stays after a page refresh
- "Load sample data" button to quickly try the app
- Dark / light mode (also saved in localStorage)
- Responsive layout that works on phones

## Tech Stack

- React 19 (JavaScript, functional components and hooks)
- Vite
- React Router (HashRouter)
- Chart.js with react-chartjs-2
- HTML and plain CSS with CSS variables for theming
- Browser localStorage for saving data

## Project Structure

```
src/
  components/      Navbar, ExpenseForm, ExpenseTable, Filters, BudgetCard,
                   CategoryChart, MonthlyChart, StatCard, ...
  pages/           Dashboard, AddExpense, History
  hooks/
    useExpenses.js      add / edit / delete expenses and the budget
    useLocalStorage.js  useState that saves to localStorage
  utils/
    categories.js   category list and chart colors
    format.js       currency and date formatting
    stats.js        totals for the dashboard and charts
    filter.js       search, filter and sort for History
    csv.js          CSV export
    sampleData.js   demo data
  App.jsx
  main.jsx
  index.css
```

## How to Run

You need Node.js 18 or newer.

```bash
# unzip the project, then open the folder
cd spendwise
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

To make a production build:

```bash
npm run build
npm run preview
```

## Notes

- Amounts are shown in Indian Rupees using the en-IN number format (for example 1,23,456).
- Because data is stored in localStorage, it is saved per browser. Clearing browser data will remove it.

## License

MIT
