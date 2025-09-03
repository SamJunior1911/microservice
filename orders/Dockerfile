# Dockerfile (trong thư mục order-service)
FROM node:18

# Tạo thư mục làm việc
WORKDIR /app

# Copy package và cài đặt
COPY package*.json ./
RUN npm install

# Copy toàn bộ mã nguồn
COPY . .

# Cấu hình port và lệnh chạy app
EXPOSE 8002
CMD ["node", "app.js"]