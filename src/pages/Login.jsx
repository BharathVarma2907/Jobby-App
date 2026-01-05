import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../store/auth'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const onLogin = (e) => {
    e.preventDefault()
    // Dummy login: set flag then redirect
    login()
    navigate('/jobs')
  }

  return (
    <div className="login-page">
      <div className="login-card panel card">
        <h2 className="login-title">Login</h2>
        <form onSubmit={onLogin} className="login-form">
          <label>
            <div className="login-label">Username</div>
            <input className="input login-input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" />
          </label>
          <label>
            <div className="login-label">Password</div>
            <input className="input login-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
          </label>
          <button className="btn login-button" type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}
