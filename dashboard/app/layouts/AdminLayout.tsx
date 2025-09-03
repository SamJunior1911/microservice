// components/layouts/AdminLayout.tsx
import { FaBox, FaUsers, FaShoppingCart, FaTags, FaSignOutAlt, FaHome, FaUserShield } from "react-icons/fa";
import React from "react";
import axios from 'axios';
import { useEffect, useState } from "react";


export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [username, setUsername] = useState("");
    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) {
            window.location.href = "/login";
            return;
        }

        try {
            const userObj = JSON.parse(storedUser);
            setUsername(userObj.name);
        } catch (error) {
            console.error("Lỗi parse user:", error);
            window.location.href = "/login";
        }
    }, []);
    return (

        <div className="flex min-h-screen bg-gray-100">

            <aside className="w-64 bg-white shadow-lg p-4 hidden md:block">
                <h2 className="text-xl font-semibold mb-6 text-indigo-600 flex items-center gap-3 bg-indigo-50 p-3 rounded-xl shadow-sm">
                    <div className="bg-indigo-100 text-indigo-700 p-2 rounded-full shadow-md">
                        <FaUserShield className="text-2xl" />
                    </div>
                    <span className="text-lg font-bold tracking-wide">{username || "Admin"}</span>
                </h2>

                <nav className="space-y-6">
                    <a
                        href="/"
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-indigo-100 transition-colors font-medium text-indigo-700"
                    >
                        <FaHome className="text-indigo-600 text-lg" />
                        <span>Trang Chủ</span>
                    </a>
                    <a href="/products" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-indigo-100 transition-colors font-medium text-indigo-700">
                        <FaBox className="text-indigo-600 text-lg" />
                        <span>Sản phẩm</span>
                    </a>
                    <a href="/custommer" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-indigo-100 transition-colors font-medium text-indigo-700">
                        <FaUsers className="text-indigo-600 text-lg" />
                        <span>Người dùng</span>
                    </a>
                    <a href="/orders" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-indigo-100 transition-colors font-medium text-indigo-700">
                        <FaShoppingCart className="text-indigo-600 text-lg" />
                        <span>Đơn hàng</span>
                    </a>
                    <a href="/category" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-indigo-100 transition-colors font-medium text-indigo-700">
                        <FaTags className="text-indigo-600 text-lg" />
                        <span>Danh mục</span>
                    </a>
                    <a href="http://localhost:5173/login" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-red-100 transition-colors font-medium text-red-600">
                        <FaSignOutAlt className="text-red-600 text-lg" />
                        <span>Đăng xuất</span>
                    </a>
                </nav>
            </aside>


            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}
