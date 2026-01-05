import { useNavigate } from 'react-router-dom'
import { applyJob, isApplied } from '../store/appliedJobs'

export default function JobCard({ job }) {
  const navigate = useNavigate()
  const goToDetails = () => navigate(`/jobs/${job.id}`)
  const applied = isApplied(job.id)
  const onApply = (e) => {
    e.stopPropagation()
    applyJob(job)
    navigate('/applied-jobs')
  }
  return (
    <article className="panel card" onClick={goToDetails} style={{ padding: 16, cursor: 'pointer' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{ width: 44, height: 44, borderRadius: 10, background: '#243147', display: 'grid', placeItems: 'center', fontSize: 20 }}>🏢</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0 }}>{job.title}</h3>
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{job.packagePerAnnum}</span>
          </div>
          <div style={{ color: 'var(--muted)', fontSize: 14 }}>⭐ {job.rating} • {job.location} • {readableType(job.employmentType)}</div>
        </div>
      </div>
      <hr style={{ borderColor: '#243147', margin: '12px 0' }} />
      <div>
        <div className="section-title">Description</div>
        <p style={{ margin: 0, color: 'var(--text)' }}>{job.jobDescription}</p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
        <button
          className="btn btn-secondary"
          onClick={onApply}
          disabled={applied}
          aria-label={applied ? 'Already applied' : 'Apply to job'}
        >
          {applied ? 'Applied' : 'Apply'}
        </button>
      </div>
    </article>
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
