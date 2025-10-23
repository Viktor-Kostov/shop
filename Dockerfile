FROM node:20-alpine AS build

WORKDIR /app

# Install build dependencies
# Copy only package manifests first for better caching
COPY package.json package-lock.json* ./

# Install all deps (including dev for build)
RUN npm ci

# Copy application source
COPY . .

# Build frontend (Vite) - produces dist/
RUN npm run build

# --- Production stage ---
FROM node:20-alpine AS prod
ENV NODE_ENV=production

WORKDIR /app

# Create non-root user for security
RUN addgroup -S app && adduser -S app -G app

# Copy package manifests and install only production dependencies
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

# Copy server source and built assets from builder
# Only copy what we need for runtime to keep image slim
COPY --from=build /app/server.js ./
COPY --from=build /app/api ./api
COPY --from=build /app/src ./src
COPY --from=build /app/dist ./dist
COPY --from=build /app/.editorconfig ./
COPY --from=build /app/vite.config.js ./
COPY --from=build /app/scripts ./scripts

# Data directory for SQLite DB (will be mounted as volume externally)
RUN mkdir -p /app/data && chown -R app:app /app
VOLUME ["/app/data"]

# Switch to non-root user
USER app

# Expose backend API port
EXPOSE 3001

# Healthcheck - assumes /api/health is available after start
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3001/api/health || exit 1

# Start the server (will serve built frontend when NODE_ENV=production)
CMD ["node", "server.js"]
