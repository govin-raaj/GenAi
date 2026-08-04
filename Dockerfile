# Build frontend assets
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

COPY frontend/package.json frontend/package-lock.json* ./
COPY frontend/ .
RUN npm install && npm run build

# Build backend and assemble final image
FROM node:20-alpine AS backend
WORKDIR /app

COPY Backend/package.json Backend/package-lock.json* ./
RUN npm install --production

COPY Backend/ .
COPY --from=frontend-builder /app/frontend/dist ./public

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

CMD ["node", "server.js"]
