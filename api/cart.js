import express from 'express'
import { cartQueries, productQueries } from '../src/services/database.js'
import { randomUUID } from 'crypto'

const router = express.Router()

// Get cart items for a user
router.get('/:userId', (req, res) => {
  try {
    const { userId } = req.params
    const items = cartQueries.getByUser.all(userId)
    res.json(items)
  } catch (error) {
    console.error('Get cart error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Add item to cart
router.post('/:userId/items', (req, res) => {
  try {
    const { userId } = req.params
    const { productId, quantity = 1 } = req.body
    
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required' })
    }

    // Check if product exists and has sufficient stock
    const product = productQueries.findById.get(productId)
    if (!product) {
      return res.status(404).json({ error: 'Product not found' })
    }

    if (product.quantity < quantity) {
      return res.status(400).json({ error: 'Insufficient stock available' })
    }

    // Check if item already exists in cart
    const existingItem = cartQueries.findByUserAndProduct.get(userId, productId)
    
    if (existingItem) {
      // Update quantity
      const newQuantity = existingItem.quantity + quantity
      
      if (product.quantity < newQuantity) {
        return res.status(400).json({ error: 'Insufficient stock available' })
      }
      
      cartQueries.updateQuantity.run(newQuantity, userId, productId)
    } else {
      // Add new item
      const id = randomUUID()
      cartQueries.create.run(id, userId, productId, quantity)
    }

    const items = cartQueries.getByUser.all(userId)
    res.json(items)
  } catch (error) {
    console.error('Add to cart error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Update cart item quantity
router.put('/:userId/items/:productId', (req, res) => {
  try {
    const { userId, productId } = req.params
    const { quantity } = req.body
    
    if (quantity === undefined || quantity < 0) {
      return res.status(400).json({ error: 'Valid quantity is required' })
    }

    if (quantity === 0) {
      // Remove item
      cartQueries.delete.run(userId, productId)
    } else {
      // Check if product has sufficient stock
      const product = productQueries.findById.get(productId)
      if (!product) {
        return res.status(404).json({ error: 'Product not found' })
      }

      if (product.quantity < quantity) {
        return res.status(400).json({ error: 'Insufficient stock available' })
      }

      const changes = cartQueries.updateQuantity.run(quantity, userId, productId)
      
      if (changes.changes === 0) {
        return res.status(404).json({ error: 'Cart item not found' })
      }
    }

    const items = cartQueries.getByUser.all(userId)
    res.json(items)
  } catch (error) {
    console.error('Update cart error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Remove item from cart
router.delete('/:userId/items/:productId', (req, res) => {
  try {
    const { userId, productId } = req.params
    
    const changes = cartQueries.delete.run(userId, productId)
    
    if (changes.changes === 0) {
      return res.status(404).json({ error: 'Cart item not found' })
    }

    const items = cartQueries.getByUser.all(userId)
    res.json(items)
  } catch (error) {
    console.error('Remove from cart error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Clear cart
router.delete('/:userId', (req, res) => {
  try {
    const { userId } = req.params
    cartQueries.clearUserCart.run(userId)
    res.json([])
  } catch (error) {
    console.error('Clear cart error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router