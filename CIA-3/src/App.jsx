import { useState, useEffect } from 'react';
import AddExpenseForm from './components/AddExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import CategoryFilter from './components/CategoryFilter';
import './App.css';

const STORAGE_KEY = 'expense_tracker_data';

function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [toast, setToast] = useState(null);

  // Persist to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddExpense = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
    showToast(`"${expense.title}" added successfully!`, 'success');
  };

  const handleDeleteExpense = (id) => {
    const target = expenses.find((e) => e.id === id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    if (target) showToast(`"${target.title}" deleted.`, 'delete');
  };

  const filteredExpenses =
    selectedCategory === 'All'
      ? expenses
      : expenses.filter((e) => e.category === selectedCategory);

  return (
    <div className="app-root">
      {/* Background orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      {/* Toast notification */}
      {toast && (
        <div className={`toast toast--${toast.type}`}>
          <span className="toast-icon">
            {toast.type === 'success' ? '✅' : '🗑️'}
          </span>
          {toast.message}
        </div>
      )}

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-logo">💳</span>
            <div>
              <h1 className="header-title">Expense Tracker</h1>
              <p className="header-sub">Manage your finances with ease</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="header-stat">
              <span className="header-stat-val">{expenses.length}</span>
              <span className="header-stat-label">Transactions</span>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* Summary */}
        <section className="section-full">
          <Summary expenses={expenses} />
        </section>

        {/* Left column: Add Form */}
        <div className="app-grid">
          <section className="col-left">
            <AddExpenseForm onAdd={handleAddExpense} />
          </section>

          {/* Right column: Filter + List */}
          <section className="col-right">
            <CategoryFilter
              selected={selectedCategory}
              onChange={setSelectedCategory}
              expenses={expenses}
            />
            <ExpenseList
              expenses={filteredExpenses}
              onDelete={handleDeleteExpense}
            />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2025 Expense Tracker &nbsp;•&nbsp; Built with React JS</p>
      </footer>
    </div>
  );
}

export default App;
