import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";
import { handleDelete } from '../categories/handleDelete';
import EditCategoryForm from '../categories/EditCategoryForm';
import AddCategoryForm from "../categories/AddCategoryForm";
export function Category() {
    const [categories, setCategories] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const fetchCategories = async () => {
        try {
            const res = await axios.get("http://localhost:8007/category", {
                withCredentials: true,
            });
            setCategories(res.data);
        } catch (err) {
            console.error("Lỗi lấy danh mục:", err);
        }
    };


    useEffect(() => {
        fetchCategories();
    }, []);

    return (
        <main className="flex flex-col items-center justify-start pt-10 pb-6 px-6 w-full max-w-4xl">
            <div className="flex justify-between items-center w-full mb-6">
                <h1 className="text-3xl font-bold text-gray-800">📂 Danh sách danh mục</h1>
                <button
                    onClick={() => setShowAddForm(true)}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition shadow"
                >
                    <FaPlus /> Thêm danh mục
                </button>
                {showAddForm && (
                    <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center  ">
                        <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 my-2 shadow-2xl">
                            <AddCategoryForm
                                onClose={() => setShowAddForm(false)}
                                onSuccess={fetchCategories}
                            />
                        </div>
                    </div>
                )}

            </div>

            <div className="w-full overflow-x-auto">
                <table className="w-full bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                    <thead>
                        <tr className="bg-gray-100 text-gray-700 text-sm">
                            <th className="text-left px-6 py-3 border-b border-gray-200">Tên danh mục</th>
                            <th className="text-left px-6 py-3 border-b border-gray-200">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(({ _id, name }) => (
                            <tr key={_id} className="hover:bg-gray-50 transition text-sm">
                                <td className="px-6 py-3 border-b border-gray-200 font-medium text-gray-800">{name}</td>
                                <td className="px-6 py-3 border-b border-gray-200 flex gap-3">
                                    <button
                                        onClick={() => setEditingCategory({ _id, name })}
                                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1"
                                    >
                                        <FaEdit />
                                        Sửa
                                    </button>
                                    {editingCategory && (
                                        <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center  ">
                                            <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 my-2 shadow-2xl">
                                                <EditCategoryForm
                                                    category={editingCategory}
                                                    onClose={() => setEditingCategory(null)}
                                                    onSuccess={fetchCategories}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <button
                                        onClick={() => handleDelete(_id, fetchCategories)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded flex items-center gap-1"
                                    >
                                        <FaTrash />
                                        Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan={2} className="text-center text-gray-500 py-6">
                                    Không có danh mục nào.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
}
