import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import FiltersSidebar from '../components/FiltersSidebar'
import SearchBar from '../components/SearchBar'
import JobCard from '../components/JobCard'
import jobsData from '../data/jobs'

export default function Jobs() {
  const [search, setSearch] = useState('')
  const [selectedTypes, setSelectedTypes] = useState(new Set())
  const [selectedSalary, setSelectedSalary] = useState(null)
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    // Simulate data loading
    setJobs(jobsData)
  }, [])

  const toggleType = (type) => {
    const next = new Set(selectedTypes)
    if (next.has(type)) next.delete(type)
    else next.add(type)
    setSelectedTypes(next)
  }

  const filteredJobs = useMemo(() => {
    return jobs
      .filter(j => j.title.toLowerCase().includes(search.trim().toLowerCase()))
      .filter(j => {
        if (selectedTypes.size === 0) return true
        return selectedTypes.has(j.employmentType)
      })
      .filter(j => {
        if (!selectedSalary) return true
        return parseLpa(j.packagePerAnnum) >= selectedSalary
      })
  }, [jobs, search, selectedTypes, selectedSalary])

  return (
    <div>
      <Header />
      <div className="container grid" style={{ marginTop: 16 }}>
        <FiltersSidebar
          selectedTypes={selectedTypes}
          onToggleType={toggleType}
          selectedSalary={selectedSalary}
          onSelectSalary={setSelectedSalary}
        />
        <main>
          <SearchBar value={search} onChange={setSearch} />
          {filteredJobs.length === 0 && (
            <div className="panel" style={{ padding: 16 }}>No jobs found</div>
          )}
          <div style={{ display: 'grid', gap: 12 }}>
            {filteredJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

function parseLpa(pkg) {
  // e.g., "20 LPA" -> 20
  const m = /([0-9]+)\s*LPA/i.exec(pkg)
  return m ? Number(m[1]) : 0
}
