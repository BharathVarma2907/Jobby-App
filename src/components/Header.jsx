import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../store/auth'
import './Header.css'

export default function Header() {
  const navigate = useNavigate()
  return (
    <header className="header">
      <div className="header__content container">
        <Link to="/jobs" className="header__brand">
          <span className="brand__logo">💼</span>
          <span className="brand__name">Jobby</span>
        </Link>
        <nav className="header__nav">
          <Link to="/jobs" className="nav__link">Jobs</Link>
          <Link to="/applied-jobs" className="nav__link">Applied Jobs</Link>
        </nav>
        <button className="header__logout" onClick={() => { logout(); navigate('/login') }}>Logout</button>
      </div>
    </header>
  )
}
