# Sử dụng Node.js 18
FROM node:18

# Tạo thư mục làm việc trong container
WORKDIR /app

# Copy file package.json và package-lock.json
COPY package*.json ./

# Cài đặt thư viện
RUN npm install

# Copy toàn bộ mã nguồn vào container
COPY . .

# Mở cổng ứng dụng (sửa nếu bạn dùng port khác)
EXPOSE 3004

# Lệnh chạy app
CMD ["node", "app.js"]
