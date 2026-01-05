const KEY = 'isLoggedIn'

export function isLoggedIn() {
  try {
    return localStorage.getItem(KEY) === 'true'
  } catch {
    return false
  }
}

export function login() {
  try { localStorage.setItem(KEY, 'true') } catch {}
}

export function logout() {
  try { localStorage.setItem(KEY, 'false') } catch {}
}
