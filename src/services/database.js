import Database from 'better-sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, '../../data/shop.db')

// Ensure data directory exists
import fs from 'fs'
const dataDir = path.dirname(dbPath)
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

// Initialize database
const db = new Database(dbPath)

// Enable foreign keys
db.pragma('foreign_keys = ON')

// Create tables
function initializeDatabase() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Products table
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      price DECIMAL(10,2) NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 0,
      image_url TEXT,
      category TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Cart items table
  db.exec(`
    CREATE TABLE IF NOT EXISTS cart_items (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      product_id TEXT NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
      UNIQUE(user_id, product_id)
    )
  `)

  // Orders table
  db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      total_amount DECIMAL(10,2) NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `)

  // Order items table
  db.exec(`
    CREATE TABLE IF NOT EXISTS order_items (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      product_id TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      price DECIMAL(10,2) NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products (id)
    )
  `)

  // Create indexes for better performance
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);
    CREATE INDEX IF NOT EXISTS idx_cart_items_user_id ON cart_items (user_id);
    CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders (user_id);
    CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items (order_id);
  `)

  console.log('Database initialized successfully')
}

// Initialize database first
initializeDatabase()

// Then prepare statements
const userQueries = {
  create: db.prepare(`
    INSERT INTO users (id, first_name, last_name, email, password_hash)
    VALUES (?, ?, ?, ?, ?)
  `),
  findByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
  findById: db.prepare('SELECT * FROM users WHERE id = ?'),
  getAll: db.prepare('SELECT * FROM users ORDER BY created_at DESC'),
  update: db.prepare(`
    UPDATE users 
    SET first_name = ?, last_name = ?, email = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `),
  delete: db.prepare('DELETE FROM users WHERE id = ?')
}

// Prepared statements for products
const productQueries = {
  create: db.prepare(`
    INSERT INTO products (id, name, description, price, quantity, image_url, category)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),
  findById: db.prepare('SELECT * FROM products WHERE id = ?'),
  getAll: db.prepare('SELECT * FROM products ORDER BY name'),
  update: db.prepare(`
    UPDATE products 
    SET name = ?, description = ?, price = ?, quantity = ?, image_url = ?, category = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `),
  updateQuantity: db.prepare(`
    UPDATE products 
    SET quantity = quantity - ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND quantity >= ?
  `),
  delete: db.prepare('DELETE FROM products WHERE id = ?')
}

// Prepared statements for cart items
const cartQueries = {
  create: db.prepare(`
    INSERT INTO cart_items (id, user_id, product_id, quantity)
    VALUES (?, ?, ?, ?)
  `),
  findByUserAndProduct: db.prepare('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?'),
  getByUser: db.prepare(`
    SELECT ci.*, p.name, p.price, p.image_url
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.id
    WHERE ci.user_id = ?
  `),
  updateQuantity: db.prepare(`
    UPDATE cart_items 
    SET quantity = ?, updated_at = CURRENT_TIMESTAMP
    WHERE user_id = ? AND product_id = ?
  `),
  delete: db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?'),
  clearUserCart: db.prepare('DELETE FROM cart_items WHERE user_id = ?')
}

// Prepared statements for orders
const orderQueries = {
  create: db.prepare(`
    INSERT INTO orders (id, user_id, total_amount, status)
    VALUES (?, ?, ?, ?)
  `),
  findById: db.prepare('SELECT * FROM orders WHERE id = ?'),
  getByUser: db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC'),
  getAll: db.prepare('SELECT * FROM orders ORDER BY created_at DESC'),
  updateStatus: db.prepare(`
    UPDATE orders 
    SET status = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `)
}

// Prepared statements for order items
const orderItemQueries = {
  create: db.prepare(`
    INSERT INTO order_items (id, order_id, product_id, quantity, price)
    VALUES (?, ?, ?, ?, ?)
  `),
  getByOrder: db.prepare(`
    SELECT oi.*, p.name
    FROM order_items oi
    JOIN products p ON oi.product_id = p.id
    WHERE oi.order_id = ?
  `)
}

// Export database instance and queries
export {
  db,
  userQueries,
  productQueries,
  cartQueries,
  orderQueries,
  orderItemQueries
}

// Utility function to close database connection
export function closeDatabase() {
  db.close()
}