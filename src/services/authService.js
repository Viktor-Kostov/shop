const USERS_KEY = 'store_users'

const SESSION_KEY = 'store_session'

function loadUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}

function saveUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list))
}

export function registerUser({ firstName, lastName, email, password }) {
  const users = loadUsers()

  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered')
  }

  const user = {
    id: crypto.randomUUID(),

    firstName,

    lastName,

    email: email.toLowerCase(),

    passwordHash: simpleHash(password), // Not secure (demo only)

    createdAt: new Date().toISOString(),
  }

  users.push(user)

  saveUsers(users)

  setSession(user.id)

  return sanitize(user)
}

export function loginUser(email, password) {
  const users = loadUsers()

  const found = users.find(
    (u) => u.email === email.toLowerCase() && u.passwordHash === simpleHash(password),
  )

  if (!found) throw new Error('Invalid credentials')

  setSession(found.id)

  return sanitize(found)
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
}

export function getCurrentUser() {
  const userId = localStorage.getItem(SESSION_KEY)

  if (!userId) return null

  const users = loadUsers()

  const user = users.find((u) => u.id === userId)

  return user ? sanitize(user) : null
}

function setSession(userId) {
  localStorage.setItem(SESSION_KEY, userId)
}

function sanitize(u) {
  const { passwordHash, ...rest } = u

  return rest
}

// Extremely naive hash (do NOT use in production)

function simpleHash(str) {
  let h = 0

  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  }

  return h.toString(16)
}
