# syntax=docker/dockerfile:1

FROM node:24-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN if [ ! -f server/config.json ]; then cp server/config.example.json server/config.json; fi && \
    npm run build:all

FROM node:24-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    COREFORGE_HOST=0.0.0.0 \
    COREFORGE_PORT=3001 \
    KNOWLEDGE_VIZ_DATA_DIR=/data \
    COREFORGE_VAULT_PATH=/data/vault

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/dist-server ./dist-server
COPY --from=builder /app/server/config.example.json ./server/config.example.json

RUN mkdir -p /data/vault && \
    cp ./server/config.example.json ./server/config.json

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3001/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "dist-server/server.mjs"]
