import { useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";

export default function AddCategoryForm({ onClose, onSuccess, category }) {
    const [newCategory, setNewCategory] = useState({
        name: "",
    });

    const handleAdd = async () => {
        try {
            const { name } = newCategory;
            if (!name) {
                return Swal.fire({
                    icon: "warning",
                    title: "Thiếu thông tin",
                    text: "Vui lòng nhập danh mục"
                });
            }

            await axios.post("http://localhost:8007/category/addcategory", newCategory, {
                withCredentials: true
            });

            await Swal.fire({
                icon: "success",
                title: "Thành công",
                text: "Thêm danh muc thành công!",
                confirmButtonText: "Đóng"
            });

            onSuccess();
            onClose();
        } catch (error) {
            console.error("Thêm lỗi:", error);
            Swal.fire({
                icon: "error",
                title: "Lỗi",
                text: "Không thể thêm danh muc",
                confirmButtonText: "Đóng"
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

                <h2 className="text-2xl font-semibold mb-6 text-gray-900">Thêm sản phẩm mới</h2>

                <input
                    autoFocus
                    type="text"
                    placeholder="Tên sản phẩm"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    value={newCategory.name}
                    onChange={e => setNewCategory({ ...newCategory, name: e.target.value })}
                />


                <div className="flex space-x-4 justify-end">
                    <button
                        onClick={handleAdd}
                        className="bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 text-white font-semibold px-6 py-3 rounded-md shadow-md transition"
                    >
                        Lưu sản phẩm
                    </button>
                    <button
                        onClick={onClose}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold px-6 py-3 rounded-md shadow-md transition"
                    >
                        Hủy
                    </button>
                </div>
            </div>
        </div>
    );
}
