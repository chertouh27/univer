FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
EXPOSE 5000
CMD ["sh", "-c", "node src/seed/createAdmin.js && node src/server.js"]
