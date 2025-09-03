const express = require("express");
const router = express.Router();
const { Order, OrderItem } = require("../models");
const axios = require("axios");

// Tạo đơn hàng
router.post("/", async (req, res) => {
    const { userId, items } = req.body;
    console.log("Received order:", req.body);
    try {
        const order = await Order.create({ userId });

        const itemRecords = items.map(item => ({
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
        }));

        await OrderItem.bulkCreate(itemRecords);

        res.status(201).json({ message: "Đơn hàng đã được tạo", orderId: order.id });
    } catch (err) {
        console.error("Lỗi tạo đơn hàng:", err);
        if (err.errors) {
            console.error("Chi tiết lỗi:", err.errors);
        }
        res.status(500).json({ message: "Lỗi tạo đơn hàng", error: err.message });
    }
});
// Lấy danh sách đơn hàng
router.get("/listorder", async (req, res) => {
    try {
        const orders = await Order.findAll({
            include: [{ model: OrderItem, as: "items" }],
        });

        // Lấy danh sách productId duy nhất từ tất cả các đơn hàng
        const allProductIds = [
            ...new Set(orders.flatMap((order) => order.items.map((item) => item.productId))),
        ];

        // Gọi Product Service để lấy thông tin sản phẩm
        const productRes = await axios.post("http://localhost:8000/products/batch", {
            ids: allProductIds,
        });

        const productMap = Object.fromEntries(
            productRes.data.map((p) => [
                p.id,
                {
                    name: p.name,
                    price: p.price,
                    image: p.image || null, // đảm bảo image luôn tồn tại
                },
            ])
        );

        // Gắn thông tin sản phẩm vào từng item & tính tổng tiền
        for (const order of orders) {
            let total = 0;

            for (const item of order.items) {
                const product = productMap[item.productId];
                item.dataValues.productName = product?.name || "Không tìm thấy";
                item.dataValues.productPrice = product?.price || 0;
                item.dataValues.productImage = product?.image || ""; // Thêm dòng này
                total += item.quantity * (product?.price || 0);
            }

            order.dataValues.totalAmount = total;
        }

        res.json(orders);
    } catch (err) {
        console.error("❌ Lỗi khi lấy danh sách đơn hàng:", err);
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
});
// Cập nhật trạng thái đơn hàng
router.put("/:id/status", async (req, res) => {
    const orderId = req.params.id;
    const { status } = req.body;

    try {
        const order = await Order.findByPk(orderId);
        if (!order) {
            return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
        }

        order.status = status;
        await order.save();

        res.json({ message: "Cập nhật trạng thái đơn hàng thành công", status: order.status });
    } catch (err) {
        console.error("❌ Lỗi cập nhật trạng thái đơn hàng:", err);
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
});
// Lấy đơn hàng theo userId
router.get("/user/:userId", async (req, res) => {
    const { userId } = req.params;
    console.log("🟡 Route /user/:userId được gọi với ID:", req.params.userId);
    try {
        const orders = await Order.findAll({
            where: { userId },
            include: [{ model: OrderItem, as: "items" }],
        });

        const productIds = [
            ...new Set(orders.flatMap((order) => order.items.map((item) => item.productId))),
        ];

        const productRes = await axios.post("http://localhost:8000/products/batch", {
            ids: productIds,
        });

        const productMap = Object.fromEntries(
            productRes.data.map((p) => [
                p.id,
                {
                    name: p.name,
                    price: p.price,
                    image: p.image || null,
                },
            ])
        );

        for (const order of orders) {
            let total = 0;
            for (const item of order.items) {
                const product = productMap[item.productId];
                item.dataValues.productName = product?.name || "Không tìm thấy";
                item.dataValues.productPrice = product?.price || 0;
                item.dataValues.productImage = product?.image || "";
                total += item.quantity * (product?.price || 0);
            }
            order.dataValues.totalAmount = total;
        }

        res.json(orders);
    } catch (err) {
        console.error("❌ Lỗi khi lấy đơn hàng theo user:", err);
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
});
router.put("/:id", async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

        await order.update(req.body);
        res.json(order);
    } catch (err) {
        res.status(500).json({ message: "Lỗi cập nhật đơn hàng", error: err.message });
    }
});


module.exports = router;
