const CATEGORIES = ['All', 'Food', 'Travel', 'Shopping', 'Bills', 'Other'];

const CATEGORY_COLORS = {
  All:      { color: '#e2e8f0', bg: 'rgba(226,232,240,0.12)', active: '#e2e8f0' },
  Food:     { color: '#ff6b6b', bg: 'rgba(255,107,107,0.12)', active: '#ff6b6b' },
  Travel:   { color: '#4ecdc4', bg: 'rgba(78,205,196,0.12)',  active: '#4ecdc4' },
  Shopping: { color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', active: '#a78bfa' },
  Bills:    { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',  active: '#fbbf24' },
  Other:    { color: '#94a3b8', bg: 'rgba(148,163,184,0.12)', active: '#94a3b8' },
};

const CATEGORY_EMOJI = {
  All: '🔍', Food: '🍔', Travel: '✈️', Shopping: '🛍️', Bills: '🧾', Other: '📌',
};

function CategoryFilter({ selected, onChange, expenses }) {
  const getCategoryCount = (cat) =>
    cat === 'All' ? expenses.length : expenses.filter((e) => e.category === cat).length;

  return (
    <div className="card filter-card">
      <div className="card-header">
        <span className="card-icon">🏷️</span>
        <h2 className="card-title">Filter by Category</h2>
      </div>
      <div className="filter-tabs" role="tablist" aria-label="Filter by category">
        {CATEGORIES.map((cat) => {
          const meta = CATEGORY_COLORS[cat];
          const isActive = selected === cat;
          const count = getCategoryCount(cat);
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              className={`filter-tab${isActive ? ' filter-tab--active' : ''}`}
              style={
                isActive
                  ? {
                      background: meta.bg,
                      color: meta.color,
                      borderColor: meta.color,
                      boxShadow: `0 0 12px ${meta.color}33`,
                    }
                  : {}
              }
              onClick={() => onChange(cat)}
            >
              <span className="filter-tab-emoji">{CATEGORY_EMOJI[cat]}</span>
              <span className="filter-tab-label">{cat}</span>
              <span
                className="filter-tab-count"
                style={isActive ? { background: meta.color + '33', color: meta.color } : {}}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryFilter;
