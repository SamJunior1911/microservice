const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^\S+@\S+\.\S+$/, "Email không hợp lệ"],
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },
    password: {
        type: String,
        required: true,
        minlength: [6, "Mật khẩu phải có ít nhất 6 ký tự"],
    },

    verified: { type: Boolean, default: false },
    verifyToken: { type: String },
    // 👇 Thêm để xử lý reset mật khẩu
    resetToken: { type: String },
    resetTokenExpire: { type: Date },
});

// Tự động hash mật khẩu khi được cập nhật
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// So sánh mật khẩu khi đăng nhập
userSchema.methods.comparePassword = function (pw) {
    return bcrypt.compare(pw, this.password);
};

module.exports = mongoose.model("User", userSchema);
