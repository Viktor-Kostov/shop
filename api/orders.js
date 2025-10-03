import express from 'express'
import { orderQueries, orderItemQueries, productQueries, cartQueries, db } from '../src/services/database.js'
import { randomUUID } from 'crypto'

const router = express.Router()

// Create order from cart
router.post('/', (req, res) => {
  try {
    const { userId } = req.body
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' })
    }

    const cartItems = cartQueries.getByUser.all(userId)
    
    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' })
    }

    // Calculate total
    const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)

    // Start transaction
    const transaction = db.transaction(() => {
      // Create order
      const orderId = randomUUID()
      orderQueries.create.run(orderId, userId, totalAmount, 'pending')

      // Create order items and update product quantities
      for (const cartItem of cartItems) {
        // Check stock availability
        const product = productQueries.findById.get(cartItem.product_id)
        if (!product || product.quantity < cartItem.quantity) {
          throw new Error(`Insufficient stock for ${cartItem.name}`)
        }

        // Create order item
        const orderItemId = randomUUID()
        orderItemQueries.create.run(
          orderItemId,
          orderId,
          cartItem.product_id,
          cartItem.quantity,
          cartItem.price
        )

        // Decrement product stock
        productQueries.updateQuantity.run(cartItem.quantity, cartItem.product_id, cartItem.quantity)
      }

      // Clear cart
      cartQueries.clearUserCart.run(userId)

      return orderId
    })

    const orderId = transaction()
    const order = getOrderWithItems(orderId)
    res.status(201).json(order)
  } catch (error) {
    console.error('Create order error:', error)
    if (error.message.includes('Insufficient stock')) {
      res.status(400).json({ error: error.message })
    } else {
      res.status(500).json({ error: 'Internal server error' })
    }
  }
})

// Get order by ID
router.get('/:orderId', (req, res) => {
  try {
    const { orderId } = req.params
    const order = getOrderWithItems(orderId)
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    
    res.json(order)
  } catch (error) {
    console.error('Get order error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get user orders
router.get('/user/:userId', (req, res) => {
  try {
    const { userId } = req.params
    const orders = orderQueries.getByUser.all(userId)
    
    const ordersWithItems = orders.map(order => ({
      ...order,
      items: orderItemQueries.getByOrder.all(order.id)
    }))
    
    res.json(ordersWithItems)
  } catch (error) {
    console.error('Get user orders error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get all orders (admin)
router.get('/', (req, res) => {
  try {
    const orders = orderQueries.getAll.all()
    
    const ordersWithItems = orders.map(order => ({
      ...order,
      items: orderItemQueries.getByOrder.all(order.id)
    }))
    
    res.json(ordersWithItems)
  } catch (error) {
    console.error('Get all orders error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Update order status
router.patch('/:orderId/status', (req, res) => {
  try {
    const { orderId } = req.params
    const { status } = req.body
    
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid order status' })
    }

    const changes = orderQueries.updateStatus.run(status, orderId)
    
    if (changes.changes === 0) {
      return res.status(404).json({ error: 'Order not found' })
    }

    const order = getOrderWithItems(orderId)
    res.json(order)
  } catch (error) {
    console.error('Update order status error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

function getOrderWithItems(orderId) {
  const order = orderQueries.findById.get(orderId)
  if (!order) {
    return null
  }

  const items = orderItemQueries.getByOrder.all(orderId)
  
  return {
    ...order,
    items
  }
}

export default router