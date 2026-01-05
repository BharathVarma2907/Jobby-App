export default function FiltersSidebar({ selectedTypes, onToggleType, selectedSalary, onSelectSalary }) {
  return (
    <aside className="panel" style={{ padding: 16 }}>
      <div style={{ marginBottom: 20 }}>
        <h3 className="section-title">Employment Type</h3>
        {['Full Time','Part Time','Internship','Freelance'].map((label) => {
          const key = label.toUpperCase().replace(' ', '')
          const checked = selectedTypes.has(key)
          return (
            <label key={key} style={{ display: 'block', marginBottom: 8 }}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleType(key)}
                style={{ marginRight: 8 }}
              />
              {label}
            </label>
          )
        })}
      </div>
      <div>
        <h3 className="section-title">Salary Range</h3>
        {[10,20,30].map((min) => (
          <label key={min} style={{ display: 'block', marginBottom: 8 }}>
            <input
              type="radio"
              name="salary"
              checked={selectedSalary === min}
              onChange={() => onSelectSalary(min)}
              style={{ marginRight: 8 }}
            />
            {min} LPA and above
          </label>
        ))}
      </div>
    </aside>
  )
}
