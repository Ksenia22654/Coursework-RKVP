FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* bun.lock* ./

RUN npm install

COPY server ./server

EXPOSE 5174

CMD ["node", "server/index.js"]
