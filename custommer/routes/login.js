
const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const { v4: uuidv4 } = require("uuid");
const router = express.Router();
const nodemailer = require("nodemailer");

const User = require("../models/User");
require("dotenv").config(); // 👈 Bắt buộc gọi nếu dùng biến môi trường

const JWT_SECRET = process.env.JWT_SECRET || "default_secret";
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password)
      return res.status(400).json({ message: "Thiếu thông tin đăng nhập" });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(401).json({ message: "Email không tồn tại" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Mật khẩu không đúng" });
    if (!user.verified) {
      return res.status(403).json({ message: "Tài khoản chưa được xác thực email. Vui lòng kiểm tra email để xác thực." });
    }
    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
      expiresIn: "5s"
      ,
    });
    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error("Lỗi trong login:", err); // ⚠️ Ghi rõ log ở đây
    res.status(500).json({ message: "Lỗi server" });
  }
});

// Quên mật khẩu (gửi token)
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user) {
      const token = crypto.randomBytes(20).toString("hex");
      user.resetToken = token;
      user.resetTokenExpire = Date.now() + 3600000; // 1 giờ
      await user.save();

      const transporter = nodemailer.createTransport({
        service: "Gmail",
        auth: {
          user: "sanglt.114010123023@vtc.edu.vn",
          pass: "msdeczbovawmwfeh",
        },
      });

      const resetLink = `http://localhost:5173/reset-password/${token}`;


      await transporter.sendMail({
        from: '"Support" <your.email@gmail.com>',
        to: email,
        subject: "Yêu cầu đặt lại mật khẩu",
        html: `
<p>Xin chào ${user.name || "bạn"},</p>
<p>Chúng tôi đã nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn.</p>
<p>Hãy nhấn vào liên kết bên dưới để đặt lại mật khẩu (liên kết này có hiệu lực trong 1 giờ):</p>
<p><a href="${resetLink}" target="_blank">${resetLink}</a></p>
<p>Nếu bạn không yêu cầu, vui lòng bỏ qua email này.</p>
        `,
      });
    }

    // ✅ Trả về cùng 1 thông báo cho tất cả các trường hợp
    res.json({
      message:
        "Nếu email tồn tại, chúng tôi đã gửi liên kết đặt lại mật khẩu. Vui lòng kiểm tra hộp thư.",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi máy chủ. Vui lòng thử lại sau." });
  }
});

// Đặt lại mật khẩu
router.post("/reset-password/:token", async (req, res) => {


  const { token } = req.params;
  const { newPassword } = req.body;

  // Kiểm tra đầu vào
  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({ message: "Mật khẩu phải có ít nhất 6 ký tự" });
  }

  try {
    console.log("🔑 Nhận token:", token);

    // Tìm user có token còn hạn
    const user = await User.findOne({
      resetToken: token,
      resetTokenExpire: { $gt: Date.now() },
    });

    if (!user) {
      console.warn("❌ Token không hợp lệ hoặc đã hết hạn");
      return res.status(400).json({ message: "Token không hợp lệ hoặc đã hết hạn" });
    }

    user.password = newPassword;

    // Xóa token sau khi dùng
    user.resetToken = undefined;
    user.resetTokenExpire = undefined;

    await user.save();
    console.log("🔑 Mật khẩu mới sẽ lưu là:", newPassword);

    console.log("✅ Đặt lại mật khẩu thành công cho:", user.email);

    res.json({ message: "Mật khẩu đã được đặt lại thành công" });
  } catch (error) {
    console.error("🔥 Lỗi server khi đặt lại mật khẩu:", error);
    res.status(500).json({ message: "Đã xảy ra lỗi máy chủ" });
  }
});
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// Đăng ký
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "Email đã được sử dụng." });

    const hashedPassword = await bcrypt.hash(password, 10);
    const verifyToken = uuidv4();

    const newUser = new User({
      name,
      email,
      password,
      verifyToken,
    });

    await newUser.save();

    const verifyLink = `http://localhost:5173/verify-email?token=${verifyToken}`;

    await transporter.sendMail({
      from: '"Xác thực Email" <no-reply@example.com>',
      to: email,
      subject: "Xác thực tài khoản",
      html: `<p>Chào ${name}, vui lòng xác thực tài khoản bằng cách nhấp vào liên kết sau:</p>
             <a href="${verifyLink}">${verifyLink}</a>`,
    });

    res.json({ msg: "Đăng ký thành công! Vui lòng kiểm tra email để xác thực." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Lỗi máy chủ." });
  }
});

router.get("/verify-email", async (req, res) => {
  const { token } = req.query;
  console.log("Token nhận được từ query:", token);
  if (!token) {
    return res.status(400).json({ success: false, message: "Thiếu token xác thực." });
  }

  const user = await User.findOne({ verifyToken: token });
  if (!user) {
    console.warn("⚠️ Không tìm thấy user với token này trong DB");
    return res.status(400).json({ success: false, message: "Token không hợp lệ hoặc đã được sử dụng." });
  }

  user.verified = true;
  user.verifyToken = null;
  await user.save();

  return res.json({ success: true, message: "✅ Xác thực thành công! Bạn có thể đăng nhập." });
});
module.exports = router;