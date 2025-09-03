# Dùng Node.js base image
FROM node:18

# Tạo thư mục làm việc trong container
WORKDIR /app

# Sao chép file cấu hình
COPY package*.json ./

# Cài các dependency
RUN npm install

# Sao chép toàn bộ mã nguồn
COPY . .

# Mở cổng 8007
EXPOSE 8007

# Lệnh khởi động app
CMD ["node", "app.js"]
