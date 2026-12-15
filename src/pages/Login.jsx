import { useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import {
  DEMO_EMAIL,
  getMatchingDemoUser,
  setDemoLoggedIn,
} from '../utils/demoAuth'
import './Login.css'

function Login({ isLoggedIn, onLogin }) {
  const navigate = useNavigate()
  const location = useLocation()
  const isSubmittingRef = useRef(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(
    location.state?.registered ? 'Registration successful! Please log in.' : '',
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isLoggedIn) {
    return <Navigate to="/" replace />
  }

  function validateForm() {
    const trimmedEmail = email.trim()

    if (!trimmedEmail || !password) {
      return 'Email and password are required.'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(trimmedEmail)) {
      return 'Please enter a valid email address.'
    }

    return ''
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (isSubmittingRef.current) {
      return
    }

    const validationError = validateForm()
    if (validationError) {
      setSuccess('')
      setError(validationError)
      return
    }

    isSubmittingRef.current = true
    setIsSubmitting(true)
    setError('')
    setSuccess('')

    const matchedUser = getMatchingDemoUser(email, password)

    if (!matchedUser) {
      setError('Incorrect email or password. Please try again.')
      isSubmittingRef.current = false
      setIsSubmitting(false)
      return
    }

    setDemoLoggedIn(matchedUser.fullName)
    onLogin()
    navigate('/', { replace: true })
  }

  return (
    <main className="login">
      <section className="login-card">
        <h1 className="login-title">Login</h1>
        <p className="login-subtitle">
          Sign in with the demo account to explore TripVista.
        </p>
        <p className="login-demo-note">
          Demo authentication only — not secure for production. Use{' '}
          <strong>{DEMO_EMAIL}</strong> / <strong>TripVista123</strong>, or an
          account you registered in this browser.
        </p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label className="login-label" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            className="login-input"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (error) setError('')
              if (success) setSuccess('')
            }}
            placeholder="you@example.com"
          />

          <label className="login-label" htmlFor="login-password">
            Password
          </label>
          <div className="login-password-row">
            <input
              id="login-password"
              className="login-input login-input-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                if (error) setError('')
                if (success) setSuccess('')
              }}
              placeholder="Enter your password"
            />
            <button
              type="button"
              className="login-toggle"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          {error ? <p className="login-error">{error}</p> : null}
          {success ? <p className="login-success">{success}</p> : null}

          <button className="login-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Login'}
          </button>
        </form>

        <p className="login-footer">
          Need an account?{' '}
          <Link to="/register" className="login-footer-link">
            Register
          </Link>
        </p>
      </section>
    </main>
  )
}

export default Login
