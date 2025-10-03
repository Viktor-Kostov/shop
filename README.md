# my-vue-app

This is a Vue 3 + SQLite e-commerce application with a lightweight database layer.

## Features

- 🛍️ Product catalog with categories
- 🛒 Shopping cart functionality
- 👤 User authentication and registration
- 📦 Order management
- 🔧 Admin panel for managing products, users, and orders
- 💾 SQLite database for persistent storage

## Database

This application uses SQLite as its database, which is perfect for development and small to medium applications:

- **No Docker required** - SQLite runs as a file-based database
- **Easy setup** - Automatically creates and seeds the database
- **Lightweight** - Perfect for development and testing
- **Production ready** - Can handle thousands of concurrent reads

### Database Schema

- **users** - User accounts with authentication
- **products** - Product catalog with pricing and inventory
- **cart_items** - Shopping cart persistence
- **orders** - Order tracking and history
- **order_items** - Individual items within orders

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Project Setup

```sh
npm install
```

### Initialize Database

```sh
npm run db:init
```

This command will:
- Create the SQLite database file
- Set up all necessary tables
- Seed with sample products and users

### Development

To run the full application (frontend + backend):

```sh
npm run dev:full
```

This will start:
- **Backend API server** on http://localhost:3001
- **Frontend development server** on http://localhost:5173

Alternatively, you can run them separately:

```sh
# Terminal 1 - Backend API
npm run server

# Terminal 2 - Frontend
npm run dev
```

### Access the Application

- **Main App**: http://localhost:5173/
- **Admin Panel**: http://localhost:5173/admin (requires login)

### Test Accounts

The database is seeded with test users:
- Email: `john@example.com`, Password: `password123`
- Email: `jane@example.com`, Password: `password123`

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Database Management

### Viewing the Database

You can inspect the SQLite database using:

1. **DB Browser for SQLite**: https://sqlitebrowser.org/
2. **SQLite Viewer VS Code Extension**
3. **Command line**: `sqlite3 /path/to/shop.db`

### Database Location

The database file is stored at: `./data/shop.db`

### Resetting the Database

To reset and re-seed the database:

```sh
rm data/shop.db
npm run db:init
```

## Architecture

- **Frontend**: Vue 3 + Pinia for state management
- **Database**: SQLite with better-sqlite3 driver
- **Authentication**: bcrypt for secure password hashing
- **Routing**: Vue Router for SPA navigation
- **Styling**: Scoped CSS components

## Admin Features

The admin panel (`/admin`) provides:
- Product management (add, edit, delete)
- User overview
- Order management and status updates
- Real-time inventory tracking
