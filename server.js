import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

// Import our database services
import './src/services/database.js'
import { seedDatabase } from './src/services/seedDatabase.js'

// Import API routes
import authRoutes from './api/auth.js'
import productRoutes from './api/products.js'
import cartRoutes from './api/cart.js'
import orderRoutes from './api/orders.js'
import userRoutes from './api/users.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/users', userRoutes)

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Shop API Server is running' })
})

// Serve static files from the dist directory in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, './dist')))
  
  // SPA fallback: serve index.html for any non-API route.
  // Express 5 + path-to-regexp no longer accepts a naked '*' pattern.
  // Use a regex to match all paths NOT starting with /api.
  app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(__dirname, './dist/index.html'))
  })
}

// Initialize database and start server
async function startServer() {
  try {
    // Seed database if needed
    await seedDatabase()
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`)
      console.log(`📊 API endpoints available at http://localhost:${PORT}/api`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

startServer()