// Frontend-only demo authentication — not secure for production.
export const DEMO_EMAIL = 'demo@tripvista.com'
export const DEMO_PASSWORD = 'TripVista123'
export const DEMO_STORAGE_KEY = 'tripvista_demo_logged_in'
export const DEMO_USER_NAME_KEY = 'tripvista_demo_user_name'
export const DEMO_USERS_KEY = 'tripvista_demo_users'
export const DEMO_USER_NAME = 'Demo Traveler'

export function isDemoLoggedIn() {
  return sessionStorage.getItem(DEMO_STORAGE_KEY) === 'true'
}

export function getDemoUserName() {
  return sessionStorage.getItem(DEMO_USER_NAME_KEY) || DEMO_USER_NAME
}

export function setDemoLoggedIn(userName = DEMO_USER_NAME) {
  sessionStorage.setItem(DEMO_STORAGE_KEY, 'true')
  sessionStorage.setItem(DEMO_USER_NAME_KEY, userName)
}

export function clearDemoLogin() {
  sessionStorage.removeItem(DEMO_STORAGE_KEY)
  sessionStorage.removeItem(DEMO_USER_NAME_KEY)
}

export function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY)
    if (!raw) {
      return []
    }

    const users = JSON.parse(raw)
    return Array.isArray(users) ? users : []
  } catch {
    return []
  }
}

function saveRegisteredUsers(users) {
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users))
}

export function isEmailRegistered(email) {
  const normalizedEmail = email.trim().toLowerCase()

  if (normalizedEmail === DEMO_EMAIL.toLowerCase()) {
    return true
  }

  return getRegisteredUsers().some(
    (user) => user.email.toLowerCase() === normalizedEmail,
  )
}

export function registerDemoUser({ fullName, email, password }) {
  const trimmedName = fullName.trim()
  const trimmedEmail = email.trim().toLowerCase()

  if (isEmailRegistered(trimmedEmail)) {
    return { success: false, error: 'An account with this email already exists.' }
  }

  const users = getRegisteredUsers()
  users.push({
    fullName: trimmedName,
    email: trimmedEmail,
    password,
  })
  saveRegisteredUsers(users)

  return { success: true }
}

export function getMatchingDemoUser(email, password) {
  const trimmedEmail = email.trim().toLowerCase()

  if (trimmedEmail === DEMO_EMAIL.toLowerCase() && password === DEMO_PASSWORD) {
    return { fullName: DEMO_USER_NAME, email: DEMO_EMAIL }
  }

  const registeredUser = getRegisteredUsers().find(
    (user) => user.email.toLowerCase() === trimmedEmail && user.password === password,
  )

  return registeredUser || null
}

// Kept for compatibility with any older demo checks.
export function checkDemoCredentials(email, password) {
  return getMatchingDemoUser(email, password) !== null
}
