import apiClient from './apiClient.js'

const SESSION_KEY = 'store_session'

export async function registerUser(userData) {
  try {
    const response = await apiClient.register(userData)
    setSession(response.user.id)
    return response.user
  } catch (error) {
    throw error
  }
}

export async function loginUser(email, password) {
  try {
    const response = await apiClient.login(email, password)
    setSession(response.user.id)
    return response.user
  } catch (error) {
    throw error
  }
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
}

export async function getCurrentUser() {
  const userId = localStorage.getItem(SESSION_KEY)

  if (!userId) return null

  try {
    const response = await apiClient.getCurrentUser(userId)
    return response.user
  } catch (error) {
    // If user not found or invalid, clear session
    console.error('Failed to get current user:', error)
    logoutUser()
    return null
  }
}

function setSession(userId) {
  localStorage.setItem(SESSION_KEY, userId)
}
