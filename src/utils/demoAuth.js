// Frontend-only demo authentication — not secure for production.
export const DEMO_EMAIL = 'demo@tripvista.com'
export const DEMO_PASSWORD = 'TripVista123'
export const DEMO_STORAGE_KEY = 'tripvista_demo_logged_in'
export const DEMO_USER_NAME = 'Demo Traveler'

export function isDemoLoggedIn() {
  return sessionStorage.getItem(DEMO_STORAGE_KEY) === 'true'
}

export function setDemoLoggedIn() {
  sessionStorage.setItem(DEMO_STORAGE_KEY, 'true')
}

export function clearDemoLogin() {
  sessionStorage.removeItem(DEMO_STORAGE_KEY)
}

export function checkDemoCredentials(email, password) {
  return email === DEMO_EMAIL && password === DEMO_PASSWORD
}
