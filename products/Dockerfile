# Dockerfile (trong thư mục product-service)
FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 8000
CMD ["node", "app.js"]