FROM node:22-alpine AS base
WORKDIR /app
RUN npm install --global pnpm@10.28.0

# Install from the lockfile before copying source to reuse dependency layers.
FROM base AS dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM dependencies AS build
COPY . .
RUN pnpm run build

FROM node:22-alpine AS runtime
WORKDIR /app
RUN npm install --global pnpm@10.28.0
ENV NODE_ENV=production
ENV ENVIRONMENT=production
ENV PORT=5000

COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/src ./src
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/package.json ./package.json
COPY --from=build --chown=node:node /app/tsconfig.json ./tsconfig.json

USER node
EXPOSE 5000
CMD ["pnpm", "run", "start"]
