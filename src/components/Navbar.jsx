import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getDemoUserName } from '../utils/demoAuth'
import './Navbar.css'

function Navbar({ isLoggedIn, onLogout }) {
  const navigate = useNavigate()

  function handleLogout() {
    onLogout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        TripVista
      </Link>
      <div className="navbar-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} end>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          About
        </NavLink>
        {isLoggedIn ? (
          <>
            <span className="navbar-welcome">Welcome, {getDemoUserName()}</span>
            <button type="button" className="nav-link nav-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  )
}

export default Navbar
