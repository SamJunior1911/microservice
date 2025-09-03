const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    title: String,
    description: String,
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
    deadline: String,
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);