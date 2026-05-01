FROM node:20-alpine AS base
WORKDIR /app

# ── Install deps (production only for final image) ────────────
FROM base AS deps
COPY package*.json ./
RUN npm ci --only=production

# ── Full build (includes devDeps for tsc + prisma generate) ───
FROM base AS builder
COPY package*.json ./
RUN npm ci
COPY prisma ./prisma
RUN npx prisma generate
COPY . .
RUN npm run build

# ── Lean runtime image ────────────────────────────────────────
FROM base AS runner
ENV NODE_ENV=production
COPY --from=deps    /app/node_modules          ./node_modules
COPY --from=builder /app/node_modules/.prisma  ./node_modules/.prisma
COPY --from=builder /app/dist                  ./dist
COPY --from=builder /app/package.json          ./
COPY --from=builder /app/prisma                ./prisma
EXPOSE 4000
CMD ["node", "dist/server.js"]
