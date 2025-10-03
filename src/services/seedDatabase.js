import { userQueries, productQueries } from './database.js'
import bcrypt from 'bcrypt'
import { randomUUID } from 'crypto'

const seedProducts = [
  {
    id: 'p1',
    name: 'MacBook Pro 14"',
    description: 'Apple MacBook Pro 14-inch with M3 chip, 8GB RAM, 512GB SSD',
    price: 1999.99,
    quantity: 5,
    category: 'laptops',
    image_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400'
  },
  {
    id: 'p2',
    name: 'Sony WH-1000XM5',
    description: 'Premium noise canceling wireless headphones',
    price: 399.99,
    quantity: 15,
    category: 'audio',
    image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400'
  },
  {
    id: 'p3',
    name: 'Logitech MX Master 3S',
    description: 'Advanced wireless mouse for productivity',
    price: 99.99,
    quantity: 30,
    category: 'accessories',
    image_url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'
  },
  {
    id: 'p4',
    name: 'Dell UltraSharp 27"',
    description: '4K USB-C monitor with excellent color accuracy',
    price: 649.99,
    quantity: 10,
    category: 'monitors',
    image_url: 'https://images.unsplash.com/photo-1527488928267-2ab2a00e17b4?w=400'
  },
  {
    id: 'p5',
    name: 'iPad Pro 12.9"',
    description: 'Apple iPad Pro with M2 chip, 128GB, Wi-Fi',
    price: 1099.99,
    quantity: 8,
    category: 'tablets',
    image_url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400'
  },
  {
    id: 'p6',
    name: 'iPhone 15 Pro',
    description: 'Latest iPhone with titanium design and A17 Pro chip',
    price: 999.99,
    quantity: 12,
    category: 'phones',
    image_url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'
  }
]

const seedUsers = [
  {
    id: 'u1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'password123'
  },
  {
    id: 'u2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    password: 'password123'
  }
]

export async function seedDatabase() {
  console.log('🌱 Seeding database...')

  try {
    // Check if data already exists
    const existingProducts = productQueries.getAll.all()
    const existingUsers = userQueries.getAll.all()

    if (existingProducts.length > 0) {
      console.log('✅ Products already exist, skipping product seeding')
    } else {
      // Seed products
      for (const product of seedProducts) {
        productQueries.create.run(
          product.id,
          product.name,
          product.description,
          product.price,
          product.quantity,
          product.image_url,
          product.category
        )
      }
      console.log(`✅ Seeded ${seedProducts.length} products`)
    }

    if (existingUsers.length > 0) {
      console.log('✅ Users already exist, skipping user seeding')
    } else {
      // Seed users
      for (const user of seedUsers) {
        const passwordHash = await bcrypt.hash(user.password, 10)
        userQueries.create.run(
          user.id,
          user.firstName,
          user.lastName,
          user.email,
          passwordHash
        )
      }
      console.log(`✅ Seeded ${seedUsers.length} users`)
    }

    console.log('🎉 Database seeding completed successfully!')
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

// Function to reset database (useful for development)
export function resetDatabase() {
  console.log('🗑️  Resetting database...')
  
  try {
    // Clear all tables
    userQueries.delete.all = userQueries.db.prepare('DELETE FROM users')
    productQueries.delete.all = productQueries.db.prepare('DELETE FROM products')
    
    // Note: Other tables will be cleared due to foreign key constraints
    
    console.log('✅ Database reset completed')
  } catch (error) {
    console.error('❌ Error resetting database:', error)
    throw error
  }
}