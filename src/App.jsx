import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Jobs from './pages/Jobs'
import JobDetails from './pages/JobDetails'
import AppliedJobs from './pages/AppliedJobs'
import RequireAuth from './components/RequireAuth'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/jobs" element={<RequireAuth><Jobs /></RequireAuth>} />
      <Route path="/jobs/:id" element={<RequireAuth><JobDetails /></RequireAuth>} />
      <Route path="/applied-jobs" element={<RequireAuth><AppliedJobs /></RequireAuth>} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )
}
