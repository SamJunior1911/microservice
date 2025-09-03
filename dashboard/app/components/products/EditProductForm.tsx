import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";

export default function EditProductForm({ product, onClose, onSuccess, categories }) {
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        image: "",
        category: "",
        quantity: ""
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || "",
                price: product.price || "",
                description: product.description || "",
                image: product.image || "",
                category: product.category || "",
                quantity: product.quantity || ""
            });
        }
    }, [product]);

    const handleUpdate = async () => {
        const { name, price, category, quantity } = formData;

        if (!name || !price || !category || !quantity) {
            return Swal.fire({
                icon: "warning",
                title: "Thiếu thông tin",
                text: "Vui lòng nhập đầy đủ tên, giá , số lượng và danh mục"
            });
        }

        if (Number(price) <= 0) {
            return Swal.fire({
                icon: "warning",
                title: "Giá sản phẩm không hợp lệ",
                text: "Giá phải lớn hơn 0"
            });
        }
        if (Number(quantity) <= 0) {
            return Swal.fire({
                icon: "warning",
                title: "Số lượng không hợp lệ ",
                text: "Số lượng phải lớn hơn 0"
            });
        }
        try {
            console.log('Updating product:', product._id, formData);
            await axios.put(`http://localhost:8000/products/${product._id}`, formData, {
                withCredentials: true
            });

            await Swal.fire({
                icon: "success",
                title: "Đã cập nhật",
                text: "Sản phẩm đã được sửa thành công",
                confirmButtonText: "Đóng"
            });

            onSuccess();
            onClose();
        } catch (err) {
            console.error("Lỗi khi sửa:", err);
            Swal.fire({
                icon: "error",
                title: "Lỗi",
                text: "Không thể cập nhật sản phẩm"
            });
        }
    };

    return (
        <div className="fixed inset-0 bg bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm animate-fadeIn">
            <div className="relative bg-gradient-to-br from-white to-gray-100 rounded-xl border border-blue-300 shadow-2xl max-w-lg w-full p-8 max-h-[90vh] overflow-y-auto animate-slideDown">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
                    aria-label="Đóng"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <h2 className="text-2xl font-semibold mb-6 text-gray-900">Sửa sản phẩm</h2>

                <input
                    type="text"
                    placeholder="Tên sản phẩm"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                />

                <input
                    type="number"
                    min="1"
                    placeholder="Giá sản phẩm"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={formData.price}
                    onChange={e => {
                        const val = e.target.value;
                        if (val === "" || Number(val) >= 0) {
                            setFormData({ ...formData, price: e.target.value })
                        }
                    }
                    }
                />

                <input

                    type="number"
                    min="1"
                    placeholder="Số lượng"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={formData.quantity}
                    onChange={e => {
                        const val = e.target.value;
                        if (Number(val) >= 0) {
                            setFormData({ ...formData, quantity: e.target.value })
                        }
                    }
                    }
                />

                <input
                    type="text"
                    placeholder="Mô tả"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                />

                <input
                    type="text"
                    placeholder="URL ảnh"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                />

                <label className="block mb-2 font-semibold text-gray-700">Danh mục</label>
                <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="w-full mb-6 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                    <option value="">-- Chọn danh mục --</option>
                    {categories.map(cat => (
                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                </select>

                <div className="flex justify-end gap-4">
                    <button
                        onClick={handleUpdate}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-md shadow-md font-semibold transition"
                    >
                        Cập nhật
                    </button>
                    <button
                        onClick={onClose}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-3 rounded-md shadow-md transition"
                    >
                        Hủy
                    </button>
                </div>
            </div>
        </div>
    );
}
