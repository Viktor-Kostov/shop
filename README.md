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

## Docker Deployment

You can run the entire application (API + built frontend) inside a Docker container. The image uses a multi-stage build: Vite builds the frontend, Express serves the static `dist/` assets and the API, and SQLite data is stored on a mounted volume.

### Build the Image

```sh
docker build -t my-vue-app:latest .
```

### Run the Container (Production Mode)

Creates a local folder `data-host/` for the SQLite file and maps container port 3001.

```sh
mkdir -p data-host
docker run -d \
	--name my-vue-app \
	-p 3001:3001 \
	-v "$(pwd)/data-host:/app/data" \
	-e NODE_ENV=production \
	my-vue-app:latest

# Check health endpoint
curl http://localhost:3001/api/health
# Or open in browser http://localhost:3001/
```

### Access

- App + API served from: http://localhost:3001/
- Health check: http://localhost:3001/api/health
- Example products API: http://localhost:3001/api/products

### Logs

```sh
docker logs -f my-vue-app
```

### Stop / Remove

```sh
docker stop my-vue-app
docker rm my-vue-app
```

### Rebuild & Redeploy (after code changes)

```sh
docker build -t my-vue-app:latest .
docker stop my-vue-app || true
docker rm my-vue-app || true
docker run -d --name my-vue-app -p 3001:3001 -v "$(pwd)/data-host:/app/data" -e NODE_ENV=production my-vue-app:latest
```

### Health Check Status

Container defines a `HEALTHCHECK` hitting `/api/health`. Inspect status:

```sh
docker inspect --format='{{json .State.Health}}' my-vue-app | jq
```

### Persisting the Database

SQLite DB file lives inside `/app/data/shop.db` in the container. The volume mount keeps data through rebuilds. To reset:

```sh
rm data-host/shop.db
docker restart my-vue-app
```
The app will recreate and seed the DB automatically at startup (see `seedDatabase.js`).

### One-Off Shell Inside Container

```sh
docker exec -it my-vue-app sh
```

### Development via Container (Optional)

Running full dev mode with hot reload inside Docker is slower; for local dev prefer native `npm run dev:full`. If needed:

```sh
docker run -it --rm -p 5173:5173 -p 3001:3001 -v "$(pwd):/app" -w /app node:20-alpine sh -c "npm ci && npm run dev:full"
```

### Testing the API Quickly

```sh
curl http://localhost:3001/api/health
curl http://localhost:3001/api/products | jq
```

### Image Size Optimization Notes

- Multi-stage build excludes dev dependencies in final image (`npm ci --omit=dev`).
- `.dockerignore` reduces build context (no host `node_modules`, DB file, etc.).
- You can switch to `--platform=linux/amd64` or `linux/arm64` using Buildx if pushing to registries.

### Cleanup Dangling Images & Volumes

```sh
docker image prune -f
docker volume prune -f
```

### Compose (Future Enhancement)

For more services (e.g., reverse proxy), consider adding a `docker-compose.yml`. Not required for SQLite file DB.

