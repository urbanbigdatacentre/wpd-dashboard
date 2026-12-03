# Next 12 does not support current Node lines; 18 is the newest it is known to build on.
FROM node:18.20.8-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# The 2022 lockfile has no entry for tsutils' TypeScript peer, which current npm would add.
RUN npm ci --legacy-peer-deps

FROM node:18.20.8-bookworm-slim AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# getStaticProps reads these at build time, so they are baked into the pages.
ARG MAPBOX_TOKEN
ARG WEATHER_API_TOKEN
ARG NEXT_PUBLIC_GOOGLE_ANALYTICS
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:18.20.8-bookworm-slim AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next ./.next
USER node
EXPOSE 3000
CMD ["npm", "start"]
