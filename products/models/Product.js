const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category', // tên model của danh mục sản phẩm
        required: true
    },
    description: {
        type: String
    },
    image: {
        type: String
    }
}, {
    timestamps: true // tự động tạo createdAt và updatedAt
});

module.exports = mongoose.model('Product', ProductSchema);