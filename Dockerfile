FROM node:24-slim AS base
RUN npm i -g pnpm

FROM base AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
ENV CI=true
RUN mount=type=cache,id=pnpm,target=/pnpm/store pnpm ci
COPY . .
RUN pnpm build

FROM base AS runner
WORKDIR /app
COPY --from=builder /app/dist/ ./dist/
COPY package.json pnpm-lock.yaml ./
RUN mount=type=cache,id=pnpm,target=/pnpm/store pnpm ci --prod
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://localhost:8080/health').then((res) => process.exit(res.ok ? 0 : 1)).catch(() => process.exit(1))"
CMD ["node", "dist/server.js"]
