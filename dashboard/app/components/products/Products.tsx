import { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import AddProductForm from '../products/AddProductForm';
import { handleDelete } from '../products/handleDelete';
import EditProductForm from '../products/EditProductForm';
import { FaEdit, FaTrash } from 'react-icons/fa';

export function Product() {
    const [editingProduct, setEditingProduct] = useState(null);
    const [products, setProducts] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchCategories = async () => {
        try {
            setIsLoading(true);
            const res = await axios.get('http://localhost:8000/cate', { withCredentials: true });
            setCategories(res.data);
        } catch (err) {
            console.error('Lỗi lấy danh mục:', err);
            setError('Không thể tải danh mục.');
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không thể tải danh mục. Vui lòng thử lại.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const fetchProducts = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get('http://localhost:8000/products', { withCredentials: true });
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
            setError('Không thể tải sản phẩm.');
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không thể tải sản phẩm. Vui lòng thử lại.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const handleChange = (e) => {
        setNewProduct({ ...newProduct, category: e.target.value });
    };

    return (
        <main className="flex flex-col items-center justify-start min-h-screen pt-12 pb-8 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto bg-gray-50">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-center w-full mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-0">
                    Quản lý sản phẩm
                </h1>
                <button
                    className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    onClick={() => setShowAddForm(true)}
                    aria-label="Thêm sản phẩm mới"
                >
                    <span className="text-sm font-medium">+ Thêm sản phẩm</span>
                </button>
            </div>



            {showAddForm && (
                <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 shadow-2xl">
                        <AddProductForm
                            onClose={() => setShowAddForm(false)}
                            onSuccess={fetchProducts}
                            categories={categories}
                        />
                    </div>
                </div>
            )}
            {isLoading && (
                <div className="flex justify-center items-center py-10">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
                </div>
            )}
            {error && !isLoading && (
                <div className="text-red-600 text-center py-4">{error}</div>
            )}

            {!isLoading && !error && (
                <div className="w-full overflow-x-auto shadow-lg rounded-lg bg-white">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Ảnh
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Tên sản phẩm
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Giá
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Mô tả
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Số lượng
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Thao tác
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {products.map(({ _id, name, price, description, image, quantity }) => (
                                <tr key={_id} className="hover:bg-gray-50 transition-colors duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <img
                                            src={image}
                                            alt={name}
                                            className="w-20 h-20 object-cover rounded-md shadow-sm"
                                            loading="lazy"
                                        />
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-semibold">
                                        {Number(price).toLocaleString('vi-VN')} VND
                                    </td>
                                    <td
                                        className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate"
                                        title={description}
                                    >
                                        {description}
                                    </td>
                                    <td
                                        className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate"
                                        title={quantity}
                                    >
                                        <strong>{quantity}</strong>

                                    </td>
                                    <td className="px-6 py-8 whitespace-nowrap flex space-x-3">
                                        <button
                                            onClick={() => setEditingProduct({ _id, name, price, description, image, quantity })}
                                            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                                            aria-label={`Sửa sản phẩm ${name}`}
                                        >
                                            <FaEdit className="text-sm" />
                                            <span>Sửa</span>
                                        </button>
                                        <button
                                            onClick={() => handleDelete(_id, fetchProducts)}
                                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                                            aria-label={`Xóa sản phẩm ${name}`}
                                        >
                                            <FaTrash className="text-sm" />
                                            <span>Xóa</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {editingProduct && (
                <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center  ">
                    <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 my-2 shadow-2xl">
                        <EditProductForm
                            product={editingProduct}
                            onClose={() => setEditingProduct(null)}
                            onSuccess={fetchProducts}
                            categories={categories}
                        />
                    </div>
                </div>
            )}
        </main>
    );
}