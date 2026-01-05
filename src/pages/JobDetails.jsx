import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import jobs from '../data/jobs'

export default function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const job = useMemo(() => jobs.find(j => String(j.id) === String(id)), [id])

  if (!job) {
    return (
      <div>
        <Header />
        <div className="container" style={{ marginTop: 16 }}>
          <div className="panel" style={{ padding: 16 }}>
            Job not found.
            <div style={{ marginTop: 12 }}>
              <button className="btn" onClick={() => navigate('/jobs')}>Back to Jobs</button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Header />
      <div className="container" style={{ marginTop: 16 }}>
        <div className="panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#243147', display: 'grid', placeItems: 'center', fontSize: 22 }}>🏢</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>{job.title}</h2>
                <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{job.packagePerAnnum}</span>
              </div>
              <div style={{ color: 'var(--muted)' }}>⭐ {job.rating} • {job.location} • {readableType(job.employmentType)}</div>
            </div>
          </div>

          <hr style={{ borderColor: '#243147', margin: '16px 0' }} />

          <section>
            <div className="section-title">Job Description</div>
            <p style={{ marginTop: 6 }}>{job.jobDescription}</p>
          </section>

          <section style={{ marginTop: 16 }}>
            <div className="section-title">Skills Required</div>
            <div>
              {job.skills.map(s => <span key={s} className="badge">{s}</span>)}
            </div>
          </section>

          <section style={{ marginTop: 16 }}>
            <div className="section-title">Life at Company</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, alignItems: 'start' }}>
              <p style={{ marginTop: 6 }}>{job.lifeAtCompany.description}</p>
              <div className="panel" style={{ height: 180, display: 'grid', placeItems: 'center' }}>
                <span style={{ fontSize: 48 }}>🏙️</span>
              </div>
            </div>
          </section>

          <div style={{ marginTop: 20 }}>
            <button className="btn" onClick={() => navigate('/jobs')}>Back to Jobs</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function readableType(type) {
  switch (type) {
    case 'FULLTIME': return 'Full Time'
    case 'PARTTIME': return 'Part Time'
    case 'INTERNSHIP': return 'Internship'
    case 'FREELANCE': return 'Freelance'
    default: return type
  }
}
