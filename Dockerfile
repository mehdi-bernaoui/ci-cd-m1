FROM node:22-alpine AS base
WORKDIR /app
COPY package*.json ./
EXPOSE 3000

FROM base AS development
ENV NODE_ENV=development
RUN npm ci
COPY src ./src
COPY tests ./tests
CMD ["npm", "run", "dev"]

FROM base AS production
ENV NODE_ENV=production
RUN npm ci --omit=dev
COPY src ./src
USER node
CMD ["node", "src/server.js"]
