import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";

export default function EditUserForm({ user, onClose, onSuccess }) {
    const [formData, setFormData] = useState({
        role: ""


    });

    useEffect(() => {
        if (user) {
            setFormData({
                role: user.role || "",
            });
        }
    }, [user]);

    const handleUpdate = async () => {
        const { role } = formData;

        if (!role) {
            return Swal.fire({
                icon: "warning",
                title: "Thiếu thông tin",
                text: "Vui lòng nhập chuc vu"
            });
        }

        try {
            await axios.put(`http://localhost:8006/${user._id}`, formData, {
                withCredentials: true
            });

            await Swal.fire({
                icon: "success",
                title: "Đã cập nhật",
                text: "Chuc vu đã được sửa thành công",
                confirmButtonText: "Đóng"
            });

            onSuccess();
            onClose();
        } catch (err) {
            console.error("Lỗi khi sửa:", err);
            Swal.fire({
                icon: "error",
                title: "Lỗi",
                text: "Không thể cập nhật chuc vu"
            });
        }
    };

    return (
        <div className="fixed inset-0 bg bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm animate-fadeIn">
            <div className="relative bg-gradient-to-br from-white to-gray-100 rounded-xl border border-blue-300 shadow-2xl max-w-lg w-full p-8 max-h-[90vh] overflow-y-auto animate-slideDown">


                <label className="block mb-2 font-semibold text-gray-700">Danh mục</label>
                <select
                    value={formData.role}
                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                    className="w-full mb-6 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                    <option value="">-- Chọn chức vụ --</option>
                    <option value="user">Người dùng</option>
                    <option value="admin">Quản trị viên</option>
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
