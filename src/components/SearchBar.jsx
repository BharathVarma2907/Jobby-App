export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit?.() }} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
      <input
        className="input"
        type="text"
        placeholder="Search by job title"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search jobs by title"
      />
      <button type="submit" className="btn">Search</button>
    </form>
  )
}
