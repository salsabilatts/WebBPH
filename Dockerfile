# Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

# copy dependency file dulu (biar cache docker kepake)
COPY package*.json ./
RUN npm install

# copy semua source
COPY . .

# build nextjs
RUN npm run build


# Production Stage
FROM node:20-alpine

WORKDIR /app
ENV NODE_ENV=production

# install only prod dependencies
COPY package*.json ./
RUN npm install

# copy hasil build
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["npm", "start"]


