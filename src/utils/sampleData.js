import { toDateString } from './format'

// [title, amount, category, daysAgo, note]
const SAMPLE = [
  ['Lunch at college canteen', 120, 'Food', 0, ''],
  ['Metro card recharge', 500, 'Travel', 1, ''],
  ['Electricity bill', 1350, 'Bills', 2, 'September usage'],
  ['Movie tickets', 480, 'Entertainment', 4, 'Weekend show with friends'],
  ['Groceries', 860, 'Food', 6, ''],
  ['Python course on Udemy', 449, 'Education', 8, ''],
  ['Mobile recharge', 299, 'Bills', 10, '28 days plan'],
  ['T-shirt', 699, 'Shopping', 12, ''],
  ['Pharmacy', 210, 'Health', 15, 'Cold medicine'],
  ['Bus to Mysuru', 350, 'Travel', 34, ''],
  ['Dinner with family', 1450, 'Food', 37, ''],
  ['Internet bill', 799, 'Bills', 40, ''],
  ['Headphones', 1999, 'Shopping', 44, ''],
  ['Gym membership', 1200, 'Health', 48, 'Monthly fee'],
  ['Textbooks', 950, 'Education', 63, 'DBMS and OS books'],
  ['Pizza night', 640, 'Food', 66, ''],
  ['Cab to airport', 780, 'Travel', 70, ''],
  ['Electricity bill', 1180, 'Bills', 74, ''],
  ['Concert ticket', 1500, 'Entertainment', 95, ''],
  ['Groceries', 920, 'Food', 98, ''],
  ['Shoes', 2499, 'Shopping', 103, ''],
  ['Doctor visit', 500, 'Health', 108, ''],
  ['Train to Chennai', 640, 'Travel', 126, 'Sleeper class'],
  ['Snacks', 180, 'Food', 129, ''],
  ['Water bill', 260, 'Bills', 133, ''],
  ['Stationery', 230, 'Education', 137, ''],
  ['Birthday gift', 850, 'Other', 140, ''],
  ['Cafe with friends', 390, 'Food', 157, ''],
  ['OTT subscription', 199, 'Entertainment', 160, ''],
  ['Mobile recharge', 299, 'Bills', 164, ''],
]

// Dates are relative to today so the demo always shows the last 6 months
export function getSampleExpenses() {
  const today = new Date()
  return SAMPLE.map(([title, amount, category, daysAgo, note]) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - daysAgo)
    return { title, amount, category, date: toDateString(d), note }
  })
}
