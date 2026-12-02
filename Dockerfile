# syntax=docker/dockerfile:1
# Targets:
#   app    - Next.js standalone server (public site + /admin + /api)
#   tools  - full source + dependencies, for `payload migrate`, seeds and (M2) the jobs worker

FROM node:24-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
COPY package.json package-lock.json .npmrc ./
RUN npm ci

FROM base AS build
# NEXT_PUBLIC_* values are inlined into the bundles at build time, so the
# public URL of the deployment must be known here (compose passes it as a build arg).
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# starter photos from the old CEIS site (gitignored); `npm run seed` uploads them into the CMS
RUN node scripts/fetch-legacy-assets.mjs
# `next build` never connects to the database (no page is prerendered at build
# time); these placeholders only satisfy config parsing.
ENV DATABASE_URL=postgres://build:build@127.0.0.1:1/build \
    PAYLOAD_SECRET=build-time-placeholder
RUN npm run build

FROM base AS app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=build /app/public ./public
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
RUN mkdir -p media && chown nextjs:nodejs media
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]

FROM build AS tools
ENV NODE_ENV=production
# same owner as the app user, so a fresh media volume created by the seed stays writable for uploads
RUN mkdir -p media && chown 1001:1001 media
CMD ["npm", "run", "migrate"]
