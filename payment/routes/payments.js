const express = require("express");
const router = express.Router();
const { Payment } = require("../models/Payment");
const axios = require("axios");

router.post("/", async (req, res) => {
    const { orderId, userId, method, amount } = req.body;

    try {

        await Payment.create({
            orderId,
            userId,
            method,
            amount,
            status: method === "cod" ? "pending" : "success"
        });


        if (method !== "cod") {
            await axios.put(`http://localhost:8002/api/orders/${orderId}/status`, {
                status: "paid"
            });
        }

        res.status(201).json({ message: "Thanh toán thành công" });
    } catch (err) {
        console.error("❌ Lỗi xử lý thanh toán:", err);
        res.status(500).json({ message: "Lỗi xử lý thanh toán", error: err.message });
    }
});

module.exports = router;
