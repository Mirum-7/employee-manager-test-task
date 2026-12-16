FROM node:22-bookworm

WORKDIR /app
COPY package.json package-lock.json ./
COPY backend/package.json backend/prisma.config.ts ./backend/
COPY backend/prisma ./backend/prisma
RUN npm ci -w backend --include-workspace-root

COPY backend ./backend
RUN npm run build -w backend && mkdir /data && chown node:node /data

USER node
ENV NODE_ENV=production
WORKDIR /app/backend
CMD ["sh", "-c", "npm run db:setup && exec node dist/main.js"]
