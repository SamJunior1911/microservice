# Dùng Node.js base image
FROM node:18

# Tạo thư mục làm việc trong container
WORKDIR /app

# Sao chép package.json và package-lock.json
COPY package*.json ./

# Cài đặt các dependency
RUN npm install

# Sao chép toàn bộ mã nguồn vào container
COPY . .

# Mở cổng 8006
EXPOSE 8006

# Lệnh khởi động ứng dụng
CMD ["node", "app.js"]