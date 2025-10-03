import express from 'express'
import { userQueries } from '../src/services/database.js'
import bcrypt from 'bcrypt'
import { randomUUID } from 'crypto'

const router = express.Router()

// Register endpoint
router.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    const normalizedEmail = email.toLowerCase()
    
    // Check if user already exists
    const existingUser = userQueries.findByEmail.get(normalizedEmail)
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' })
    }

    // Hash password securely
    const passwordHash = await bcrypt.hash(password, 10)

    const userId = randomUUID()

    // Insert user into database
    userQueries.create.run(
      userId,
      firstName,
      lastName,
      normalizedEmail,
      passwordHash
    )

    const user = userQueries.findById.get(userId)
    const sanitizedUser = sanitizeUser(user)

    res.status(201).json({ user: sanitizedUser })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const normalizedEmail = email.toLowerCase()
    
    const user = userQueries.findByEmail.get(normalizedEmail)
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash)
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const sanitizedUser = sanitizeUser(user)
    res.json({ user: sanitizedUser })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get current user endpoint
router.get('/me/:userId', (req, res) => {
  try {
    const { userId } = req.params
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' })
    }

    const user = userQueries.findById.get(userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const sanitizedUser = sanitizeUser(user)
    res.json({ user: sanitizedUser })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

function sanitizeUser(user) {
  if (!user) return null
  
  const { password_hash, ...rest } = user
  
  // Convert snake_case to camelCase for frontend consistency
  return {
    id: rest.id,
    firstName: rest.first_name,
    lastName: rest.last_name,
    email: rest.email,
    createdAt: rest.created_at,
    updatedAt: rest.updated_at
  }
}

export default router