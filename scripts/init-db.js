#!/usr/bin/env node

import { seedDatabase } from '../src/services/seedDatabase.js'

async function init() {
  console.log('🚀 Initializing database...')
  
  try {
    await seedDatabase()
    console.log('✅ Database initialization completed successfully!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Database initialization failed:', error)
    process.exit(1)
  }
}

init()