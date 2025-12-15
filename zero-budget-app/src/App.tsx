import { useState, useEffect } from 'react';
import { BudgetForm } from './components/BudgetForm';
import { BudgetSummary } from './components/BudgetSummary';
import { PaycheckAllocator } from './components/PaycheckAllocator';
import { WeeklyPlanner } from './components/WeeklyPlanner';
import type { Income, Expense } from './types';
import { Wallet } from 'lucide-react';
import { Toaster } from 'sonner';

function App() {
  // Persistence Keys (Updated to v2 to load new defaults)
  const STORAGE_KEY_INCOME = 'budget_incomes_v2';
  const STORAGE_KEY_EXPENSE = 'budget_expenses_v2';
  const STORAGE_KEY_SAVINGS = 'budget_savings_v2';

  // Default Data
  const defaultIncomes: Income[] = [
    { id: '1', source: 'Day Job', weeklyAmount: 4000 },
    { id: '2', source: 'Night Job', weeklyAmount: 7000 },
  ];

  const defaultExpenses: Expense[] = [
    { id: '1', name: 'Rent', amount: 4000, frequency: 'Monthly', isFlexible: false },
    { id: '2', name: 'Electricity', amount: 2000, frequency: 'Monthly', isFlexible: false }, // Upper bound of 1500-2000
    { id: '3', name: 'Water Bill', amount: 300, frequency: 'Monthly', isFlexible: false },
    { id: '4', name: 'Gas', amount: 350, frequency: 'Weekly', isFlexible: true },
    { id: '5', name: 'Loans', amount: 2000, frequency: 'Monthly', isFlexible: false },
    { id: '6', name: 'Wifi', amount: 200, frequency: 'Weekly', isFlexible: false },
    { id: '7', name: 'Coffee', amount: 400, frequency: 'Weekly', isFlexible: true }, // Max of 390-400
    { id: '8', name: 'Food (Weekdays)', amount: 0, frequency: 'Weekly', isFlexible: true },
    { id: '9', name: 'Food (Weekends)', amount: 0, frequency: 'Weekly', isFlexible: true },
  ];

  // State initialization with localStorage check
  const [incomes, setIncomes] = useState<Income[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_INCOME);
    return saved ? JSON.parse(saved) : defaultIncomes;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_EXPENSE);
    return saved ? JSON.parse(saved) : defaultExpenses;
  });

  const [savings, setSavings] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_SAVINGS);
    return saved ? parseFloat(saved) : 0;
  });

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_INCOME, JSON.stringify(incomes));
  }, [incomes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_EXPENSE, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SAVINGS, savings.toString());
  }, [savings]);

  return (
    <div className="app-container">
      <Toaster position="top-right" richColors />
      <header className="app-header">
        <div className="logo">
          <Wallet className="logo-icon" size={32} />
          <h1>Zero<span className="accent">Budget</span></h1>
        </div>
        <p className="tagline">Personal Zero-Based Budgeting (PHP)</p>
      </header>

      <main className="main-content">
        <div className="left-column">
          <BudgetForm
            incomes={incomes}
            setIncomes={setIncomes}
            expenses={expenses}
            setExpenses={setExpenses}
            savings={savings}
            setSavings={setSavings}
          />
        </div>

        <div className="right-column">
          <BudgetSummary
            incomes={incomes}
            expenses={expenses}
            savings={savings}
          />
          <PaycheckAllocator expenses={expenses} savingsTarget={savings} />
          <WeeklyPlanner expenses={expenses} />
        </div>
      </main>
    </div>
  );
}

export default App;
