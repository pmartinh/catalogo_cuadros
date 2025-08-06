# backend/Dockerfile
FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Serve frontend if it exists
RUN mkdir -p frontend/dist

EXPOSE 4000
CMD ["node", "app.js"]
