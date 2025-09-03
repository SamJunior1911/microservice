const express = require("express");
const app = express();
const paymentRoutes = require("./routes/payments");
const sequelize = require("./config/db");
const cors = require("cors");

// ✅ Đặt cors lên trên đầu trước mọi route
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
    credentials: true
}));

app.use(express.json());

// ✅ Route API
app.use("/api/payments", paymentRoutes);

// ✅ Kết nối database & chạy server
sequelize.sync().then(() => {
    console.log("✅ Kết nối DB & sync thành công");
    app.listen(3004, () => console.log("🚀 Payment Service chạy tại http://localhost:3004"));
}).catch((err) => {
    console.error("❌ Lỗi kết nối DB:", err);
});
