FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
# Install Prisma CLI for client generation, then remove development dependencies.
RUN npm install
COPY . .
RUN npx prisma generate && npm prune --omit=dev
EXPOSE 8080
CMD ["node","src/server.js"]
