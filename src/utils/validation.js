export function validateRegistration({ firstName, lastName, email, password }) {
  if (!firstName?.trim()) return 'First name required'

  if (!lastName?.trim()) return 'Last name required'

  if (!email?.includes('@')) return 'Invalid email'

  if (!password || password.length < 6) return 'Password min 6 chars'

  return null
}

export function validateLogin(email, password) {
  if (!email || !email.includes('@')) return 'Email invalid'

  if (!password) return 'Password required'

  return null
}
