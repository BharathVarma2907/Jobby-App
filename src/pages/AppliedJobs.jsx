import { useEffect, useState } from 'react'
import Header from '../components/Header'
import { getApplied, removeJob } from '../store/appliedJobs'
import { useNavigate } from 'react-router-dom'

export default function AppliedJobs() {
  const [applied, setApplied] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    setApplied(getApplied())
  }, [])

  const onRemove = (id) => {
    const next = removeJob(id)
    setApplied(next)
  }

  return (
    <div>
      <Header />
      <div className="container" style={{ marginTop: 16 }}>
        <h2 style={{ marginTop: 0 }}>Applied Jobs</h2>
        {applied.length === 0 ? (
          <div className="panel" style={{ padding: 16 }}>
            You haven't applied to any jobs yet.
            <div style={{ marginTop: 12 }}>
              <button className="btn" onClick={() => navigate('/jobs')}>Browse Jobs</button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {applied.map(job => (
              <article key={job.id} className="panel card" style={{ padding: 16 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: '#243147', display: 'grid', placeItems: 'center', fontSize: 20 }}>🏢</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <h3 style={{ margin: 0 }}>{job.title}</h3>
                      <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{job.packagePerAnnum}</span>
                    </div>
                    <div style={{ color: 'var(--muted)', fontSize: 14 }}>⭐ {job.rating} • {job.location}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
                  <button className="btn btn-ghost" onClick={() => navigate(`/jobs/${job.id}`)}>View</button>
                  <button className="btn btn-secondary" onClick={() => onRemove(job.id)}>Remove</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
