#!/usr/bin/env node

import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, '../data/shop.db')

console.log('Database location:', dbPath)
console.log('You can open this file with any SQLite browser like:')
console.log('- DB Browser for SQLite (https://sqlitebrowser.org/)')
console.log('- SQLite Viewer VS Code extension')
console.log('- Command line: sqlite3', dbPath)