# Stage 1: Build React frontend
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Production server
FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server/ ./
COPY --from=builder /app/dist ./public

EXPOSE 8080
CMD ["node", "index.js"]