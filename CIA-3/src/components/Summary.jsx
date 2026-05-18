function Summary({ expenses }) {
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalIncome = 50000; // Fixed monthly income placeholder

  const balance = totalIncome - totalExpenses;
  const spentPercent = Math.min((totalExpenses / totalIncome) * 100, 100);

  const cards = [
    {
      id: 'income',
      label: 'Total Income',
      value: totalIncome,
      icon: '💰',
      color: '#4ade80',
      gradient: 'linear-gradient(135deg, #052e16 0%, #14532d 100%)',
      border: '#16a34a',
    },
    {
      id: 'expenses',
      label: 'Total Expenses',
      value: totalExpenses,
      icon: '💸',
      color: '#f87171',
      gradient: 'linear-gradient(135deg, #1c0a0a 0%, #450a0a 100%)',
      border: '#dc2626',
    },
    {
      id: 'balance',
      label: 'Balance',
      value: balance,
      icon: balance >= 0 ? '✅' : '⚠️',
      color: balance >= 0 ? '#60a5fa' : '#fb923c',
      gradient:
        balance >= 0
          ? 'linear-gradient(135deg, #0a1628 0%, #172554 100%)'
          : 'linear-gradient(135deg, #1c0f04 0%, #431407 100%)',
      border: balance >= 0 ? '#2563eb' : '#ea580c',
    },
  ];

  return (
    <div className="summary-section">
      <div className="summary-header">
        <span className="card-icon">📊</span>
        <h2 className="card-title">Summary</h2>
      </div>

      <div className="summary-cards">
        {cards.map((card) => (
          <div
            key={card.id}
            className="summary-card"
            style={{ background: card.gradient, borderColor: card.border + '55' }}
          >
            <div className="summary-card-top">
              <span className="summary-card-icon">{card.icon}</span>
              <span className="summary-card-label">{card.label}</span>
            </div>
            <span className="summary-card-value" style={{ color: card.color }}>
              ₹{Math.abs(card.value).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              {card.id === 'balance' && balance < 0 && (
                <span className="overspent-badge"> Over Budget</span>
              )}
            </span>
          </div>
        ))}
      </div>

      <div className="progress-section">
        <div className="progress-labels">
          <span className="progress-label">Budget Used</span>
          <span className="progress-pct" style={{ color: spentPercent > 80 ? '#f87171' : '#94a3b8' }}>
            {spentPercent.toFixed(1)}%
          </span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{
              width: `${spentPercent}%`,
              background:
                spentPercent > 80
                  ? 'linear-gradient(90deg, #dc2626, #f87171)'
                  : spentPercent > 50
                  ? 'linear-gradient(90deg, #d97706, #fbbf24)'
                  : 'linear-gradient(90deg, #16a34a, #4ade80)',
            }}
          />
        </div>
        <div className="progress-legend">
          <span>₹0</span>
          <span>₹{totalIncome.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
}

export default Summary;
