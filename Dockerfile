# Build stage
FROM node:22-alpine AS builder
# Set working dir
WORKDIR /app
# Copy package files
COPY package*.json ./
# install dependencies
RUN npm ci --only=production && npm cache clean --force
# copy source code
COPY . .

# Prod stage
FROM node:22-alpine AS production
# set working dir
WORKDIR /app
# create non-root user
RUN addgroup -g 1001 -S nodejs && \
  adduser -S nodejs -u 1001
# copy built application from buuilder stage
COPY --from=builder --chown=nodejs:nodejs /app /app
# Switch to non-root user
USER nodejs
# expose port
EXPOSE 3000
# add health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
   CMD node -e "require('http').get('http://localhost:3000/health', (res) => {process.exit(res.statusCode === 200 ? 0 : 1) })"

CMD [ "node", "src/server.js" ]