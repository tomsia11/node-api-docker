# Build stage
FROM node:22-alpine AS builder
# Set working dir
WORKDIR /app
# Copy package files
COPY package*.json ./
# install dependencies
RUN npm ci --omit=dev && npm cache clean --force
# Prod stage
FROM node:22-alpine AS production
ENV NODE_ENV=production
# set working dir
WORKDIR /app
# copy built application from buuilder stage
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package*.json ./
COPY --chown=node:node src ./src
# Switch to non-root user
USER node
# expose port
EXPOSE 3000
# add health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (res) => process.exit(res.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"


CMD [ "node", "src/server.js" ]
