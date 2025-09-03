const express = require("express");
const Task = require("../models/Task");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, async (req, res) => {
    try {
        const { title, description, deadline, status } = req.body;
        const newTask = new Task({
            userId: req.user.id,
            title,
            description,
            status,
            deadline,
        });
        await newTask.save();
        res.status(201).json(newTask);
    } catch (err) {
        console.error("Lỗi tạo task:", err);
        res.status(500).json({ message: "Không thể tạo task" });
    }
});

router.get("/", verifyToken, async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: "Lỗi khi lấy danh sách task" });
    }
});

router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;
        const deletedTask = await Task.findOneAndDelete({ _id: taskId, userId });
        if (!deletedTask) {
            return res.status(404).json({ message: "Không tìm thấy công việc" });
        }

        res.status(200).json({ message: "Xoá thành công" });
    } catch (error) {
        console.error("Lỗi xoá task:", error);
        res.status(500).json({ message: "Lỗi máy chủ" });
    }
});
router.put("/:id", verifyToken, async (req, res) => {
    const { id } = req.params;
    const { title, description, status, deadline } = req.body;

    try {
        const updated = await Task.findOneAndUpdate(
            { _id: id, userId: req.user.id },
            { title, description, status, deadline },
            { new: true }
        );

        if (!updated) return res.status(404).json({ message: "Không tìm thấy công việc" });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
});



module.exports = router;