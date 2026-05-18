import { useState } from 'react';

const CATEGORY_META = {
  Food:     { emoji: '🍔', color: '#ff6b6b', bg: 'rgba(255,107,107,0.12)' },
  Travel:   { emoji: '✈️', color: '#4ecdc4', bg: 'rgba(78,205,196,0.12)' },
  Shopping: { emoji: '🛍️', color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
  Bills:    { emoji: '🧾', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  Other:    { emoji: '📌', color: '#94a3b8', bg: 'rgba(148,163,184,0.12)' },
};

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function ExpenseList({ expenses, onDelete }) {
  const [deleteId, setDeleteId] = useState(null);

  const handleDelete = (id) => {
    setDeleteId(id);
    setTimeout(() => {
      onDelete(id);
      setDeleteId(null);
    }, 350);
  };

  if (expenses.length === 0) {
    return (
      <div className="card expense-list-card">
        <div className="card-header">
          <span className="card-icon">🧾</span>
          <h2 className="card-title">Expense List</h2>
          <span className="expense-count badge">0</span>
        </div>
        <div className="empty-state">
          <div className="empty-icon">💸</div>
          <p className="empty-text">No expenses yet.</p>
          <p className="empty-sub">Add your first expense above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card expense-list-card">
      <div className="card-header">
        <span className="card-icon">🧾</span>
        <h2 className="card-title">Expense List</h2>
        <span className="expense-count badge">{expenses.length}</span>
      </div>
      <ul className="expense-ul">
        {expenses.map((exp) => {
          const meta = CATEGORY_META[exp.category] || CATEGORY_META['Other'];
          const isDeleting = deleteId === exp.id;
          return (
            <li
              key={exp.id}
              className={`expense-item${isDeleting ? ' expense-item--deleting' : ''}`}
            >
              <div
                className="expense-icon-wrap"
                style={{ background: meta.bg, border: `1.5px solid ${meta.color}33` }}
              >
                <span className="expense-emoji">{meta.emoji}</span>
              </div>
              <div className="expense-info">
                <span className="expense-title">{exp.title}</span>
                <div className="expense-meta-row">
                  <span
                    className="cat-tag"
                    style={{ color: meta.color, background: meta.bg, border: `1px solid ${meta.color}44` }}
                  >
                    {exp.category}
                  </span>
                  <span className="expense-date">📅 {formatDate(exp.date)}</span>
                </div>
              </div>
              <div className="expense-right">
                <span className="expense-amount">₹{exp.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(exp.id)}
                  title="Delete expense"
                  aria-label={`Delete ${exp.title}`}
                >
                  🗑️
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ExpenseList;
export { CATEGORY_META };
