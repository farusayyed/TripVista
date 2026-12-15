import { useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { registerDemoUser } from '../utils/demoAuth'
import './Register.css'

function Register({ isLoggedIn }) {
  const navigate = useNavigate()
  const isSubmittingRef = useRef(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isLoggedIn) {
    return <Navigate to="/" replace />
  }

  function clearMessages() {
    if (error) setError('')
    if (success) setSuccess('')
  }

  function validateForm() {
    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      return 'All fields are required.'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(trimmedEmail)) {
      return 'Please enter a valid email address.'
    }

    if (password.length < 8) {
      return 'Password must be at least 8 characters.'
    }

    if (password !== confirmPassword) {
      return 'Password and Confirm Password must match.'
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

    const result = registerDemoUser({
      fullName,
      email,
      password,
    })

    if (!result.success) {
      setError(result.error)
      isSubmittingRef.current = false
      setIsSubmitting(false)
      return
    }

    setSuccess('Registration successful! Redirecting to Login…')

    window.setTimeout(() => {
      navigate('/login', {
        replace: true,
        state: { registered: true },
      })
    }, 1200)
  }

  return (
    <main className="register">
      <section className="register-card">
        <h1 className="register-title">Register</h1>
        <p className="register-subtitle">
          Create a demo account to sign in to TripVista.
        </p>
        <p className="register-demo-note">
          Demo registration only — accounts are stored in this browser with
          localStorage and are not secure for production.
        </p>

        <form className="register-form" onSubmit={handleSubmit} noValidate>
          <label className="register-label" htmlFor="register-name">
            Full Name
          </label>
          <input
            id="register-name"
            className="register-input"
            type="text"
            name="fullName"
            autoComplete="name"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value)
              clearMessages()
            }}
            placeholder="Your full name"
          />

          <label className="register-label" htmlFor="register-email">
            Email
          </label>
          <input
            id="register-email"
            className="register-input"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              clearMessages()
            }}
            placeholder="you@example.com"
          />

          <label className="register-label" htmlFor="register-password">
            Password
          </label>
          <div className="register-password-row">
            <input
              id="register-password"
              className="register-input register-input-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                clearMessages()
              }}
              placeholder="At least 8 characters"
            />
            <button
              type="button"
              className="register-toggle"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <label className="register-label" htmlFor="register-confirm-password">
            Confirm Password
          </label>
          <div className="register-password-row">
            <input
              id="register-confirm-password"
              className="register-input register-input-password"
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value)
                clearMessages()
              }}
              placeholder="Re-enter your password"
            />
            <button
              type="button"
              className="register-toggle"
              onClick={() => setShowConfirmPassword((current) => !current)}
              aria-label={
                showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
              }
            >
              {showConfirmPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          {error ? <p className="register-error">{error}</p> : null}
          {success ? <p className="register-success">{success}</p> : null}

          <button
            className="register-submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating account…' : 'Register'}
          </button>
        </form>

        <p className="register-footer">
          Already have an account?{' '}
          <Link to="/login" className="register-footer-link">
            Login
          </Link>
        </p>
      </section>
    </main>
  )
}

export default Register
