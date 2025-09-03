import { useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";

export default function AddProductForm({ onClose, onSuccess, categories }) {
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        description: "",
        image: "",
        category: "",
        quantity: ""
    });
    const handleAdd = async () => {
        try {
            const { name, price, category, image, quantity } = newProduct;
            if (!name || !price || !category || !image || !quantity) {
                return Swal.fire({
                    icon: "warning",
                    title: "Thiếu thông tin",
                    text: "Vui lòng nhập đầy đủ tên, giá, đường dẫn ảnh, số lượng  và danh mục",
                    timer: 2000
                });
            }

            if (Number(price) <= 0) {
                return Swal.fire({
                    icon: "warning",
                    title: "Giá sản phẩm không hợp lệ",
                    text: "Giá phải lớn hơn 0",
                    timer: 2000
                });
            }

            await axios.post("http://localhost:8000/products/addproducts", newProduct, {
                withCredentials: true
            });

            await Swal.fire({
                icon: "success",
                title: "Thành công",
                text: "Thêm sản phẩm thành công!",
                confirmButtonText: "Đóng",
                timer: 2000
            });

            onSuccess();
            onClose();
        } catch (error) {
            console.error("Thêm lỗi:", error);
            Swal.fire({
                icon: "error",
                title: "Lỗi",
                text: "Không thể thêm sản phẩm",
                confirmButtonText: "Đóng",
                timer: 2000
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
                    value={newProduct.name}
                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                />

                <input
                    type="number"
                    min="1"
                    placeholder="Giá sản phẩm"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    value={newProduct.price}
                    onChange={e => {
                        const val = e.target.value;
                        if (val === "" || Number(val) >= 0) {
                            setNewProduct({ ...newProduct, price: val });
                        }
                    }}
                />
                <input
                    type="number"
                    min="1"
                    placeholder="Số lượng sản phẩm"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    value={newProduct.quantity}
                    onChange={e => {
                        const val = e.target.value;
                        if (val === "" || Number(val) >= 1) {
                            setNewProduct({ ...newProduct, quantity: val });
                        }
                    }}
                />


                <input
                    type="text"
                    placeholder="Mô tả"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    value={newProduct.description}
                    onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                />

                <input
                    type="text"
                    placeholder="URL ảnh"
                    className="w-full mb-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    value={newProduct.image}
                    onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
                />

                <label className="block mb-2 font-semibold text-gray-700">Danh mục</label>
                <select
                    name="category"
                    onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                    value={newProduct.category}
                    className="w-full mb-6 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                >
                    <option value="">-- Chọn danh mục --</option>
                    {categories.map(cat => (
                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                </select>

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
