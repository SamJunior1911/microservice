import { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { FaEdit, FaBan, FaUsersCog } from 'react-icons/fa';
import EditUserForm from '../custommer/EditUserForm';
export function Custommer() {
    const [custommers, setCustommers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [editingUsers, setEditingUsers] = useState(null);
    const fetchCustommers = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get('http://localhost:8006/users', { withCredentials: true });
            setCustommers(response.data);
        } catch (error) {
            console.error('Error fetching custommers:', error);
            setError('Không tim thay nguoi dung');
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không thể tim thay . Vui lòng thử lại.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCustommers();
    }, []);


    return (
        <main className="flex flex-col items-center justify-start min-h-screen pt-12 pb-8 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto bg-gray-50">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-center w-full mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-700 mb-4 sm:mb-0 flex items-center gap-3">
                    <FaUsersCog className="text-indigo-600 text-3xl sm:text-4xl" />
                    Quản lý người dùng
                </h1>
            </div>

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
                                    Tên người dùng
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Email
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Tuổi

                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Chuc vu

                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                                >
                                    Thao Tác

                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {custommers.map(({ _id, name, email, age, role }) => (
                                <tr key={_id} className="hover:bg-gray-50 transition-colors duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-black-600 font-semibold">{email}
                                    </td>
                                    <td
                                        className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate"
                                        title={age}
                                    >
                                        {age}
                                    </td>
                                    <td
                                        className="px-6 py-4 text-lg text-gray-900 max-w-xs truncate"
                                        title={role}
                                    >
                                        <strong> {role}</strong>
                                    </td>
                                    <td className="px-6 py-8 whitespace-nowrap flex space-x-3">
                                        <button
                                            onClick={() => setEditingUsers({ _id, role })}
                                            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                                            aria-label={`Sửa chức vụ ${role}`}
                                        >
                                            <FaEdit className="text-sm" />
                                            <span>Sửa</span>
                                        </button>

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {editingUsers && (
                <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center  ">
                    <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 my-2 shadow-2xl">
                        <EditUserForm
                            user={editingUsers}
                            onClose={() => setEditingUsers(null)}
                            onSuccess={fetchCustommers}
                        />
                    </div>
                </div>
            )}
        </main>
    );
}