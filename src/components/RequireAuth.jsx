import { isLoggedIn } from '../store/auth'
import { Navigate } from 'react-router-dom'

export default function RequireAuth({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />
  }
  return children
}
