import express from 'express'
import { productQueries } from '../src/services/database.js'
import { randomUUID } from 'crypto'

const router = express.Router()

// Get all products
router.get('/', (req, res) => {
  try {
    const products = productQueries.getAll.all()
    res.json(products)
  } catch (error) {
    console.error('Get products error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get product by ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params
    const product = productQueries.findById.get(id)
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' })
    }
    
    res.json(product)
  } catch (error) {
    console.error('Get product error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Create new product
router.post('/', (req, res) => {
  try {
    const { name, description, price, quantity, imageUrl, category } = req.body
    
    if (!name || price === undefined || quantity === undefined) {
      return res.status(400).json({ error: 'Name, price, and quantity are required' })
    }
    
    const id = randomUUID()
    
    productQueries.create.run(
      id,
      name,
      description || null,
      price,
      quantity || 0,
      imageUrl || null,
      category || null
    )
    
    const product = productQueries.findById.get(id)
    res.status(201).json(product)
  } catch (error) {
    console.error('Create product error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Update product
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params
    const { name, description, price, quantity, imageUrl, category } = req.body
    
    if (!name || price === undefined || quantity === undefined) {
      return res.status(400).json({ error: 'Name, price, and quantity are required' })
    }
    
    const changes = productQueries.update.run(
      name,
      description,
      price,
      quantity,
      imageUrl,
      category,
      id
    )
    
    if (changes.changes === 0) {
      return res.status(404).json({ error: 'Product not found' })
    }
    
    const product = productQueries.findById.get(id)
    res.json(product)
  } catch (error) {
    console.error('Update product error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Delete product
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params
    
    const changes = productQueries.delete.run(id)
    
    if (changes.changes === 0) {
      return res.status(404).json({ error: 'Product not found' })
    }
    
    res.json({ success: true })
  } catch (error) {
    console.error('Delete product error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Update product stock (for purchases)
router.patch('/:id/stock', (req, res) => {
  try {
    const { id } = req.params
    const { amount } = req.body
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount is required' })
    }
    
    const product = productQueries.findById.get(id)
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' })
    }
    
    if (product.quantity < amount) {
      return res.status(400).json({ error: 'Insufficient stock' })
    }
    
    const changes = productQueries.updateQuantity.run(amount, id, amount)
    
    if (changes.changes === 0) {
      return res.status(400).json({ error: 'Failed to update stock' })
    }
    
    const updatedProduct = productQueries.findById.get(id)
    res.json(updatedProduct)
  } catch (error) {
    console.error('Update stock error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router