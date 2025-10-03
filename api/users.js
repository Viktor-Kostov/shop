import express from 'express'
import { userQueries } from '../src/services/database.js'

const router = express.Router()

// Get all users (admin)
router.get('/', (req, res) => {
  try {
    const users = userQueries.getAll.all().map(sanitizeUser)
    res.json(users)
  } catch (error) {
    console.error('Get users error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get user by ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params
    const user = userQueries.findById.get(id)
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    
    res.json(sanitizeUser(user))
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