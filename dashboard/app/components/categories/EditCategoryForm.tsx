import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";

export default function EditCategoryForm({ category, onClose, onSuccess }) {
    const [formData, setFormData] = useState({
        name: ""
    });

    useEffect(() => {
        if (category) {
            setFormData({ name: category.name || "" });
        }
    }, [category]);

    const handleUpdate = async () => {
        if (!formData.name.trim()) {
            return Swal.fire({
                icon: "warning",
                title: "Thiếu thông tin",
                text: "Vui lòng nhập tên danh mục"
            });
        }

        try {
            await axios.put(`http://localhost:8007/category/${category._id}`, formData, {
                withCredentials: true
            });

            await Swal.fire({
                icon: "success",
                title: "Đã cập nhật",
                text: "Danh mục đã được cập nhật thành công",
                confirmButtonText: "Đóng"
            });

            onSuccess();
            onClose();
        } catch (err) {
            console.error("Lỗi khi sửa:", err);
            Swal.fire({
                icon: "error",
                title: "Lỗi",
                text: "Không thể cập nhật danh mục"
            });
        }
    };

    return (
        <div className="fixed inset-0 bg bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm animate-fadeIn">
            <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-8 animate-slideDown">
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

                <h2 className="text-2xl font-semibold mb-6 text-gray-900">Sửa danh mục</h2>

                <input
                    type="text"
                    placeholder="Tên danh mục"
                    className="w-full mb-6 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                />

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
