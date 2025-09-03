import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [editingOrderId, setEditingOrderId] = useState(null);
    const [newStatus, setNewStatus] = useState("");

    useEffect(() => {
        axios
            .get("http://localhost:8002/api/orders/listorder")
            .then((res) => setOrders(res.data))
            .catch((err) => console.error("Lỗi khi lấy đơn hàng:", err));
    }, []);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "pending":
            case "đang xử lý":
                return "text-yellow-500 bg-yellow-100";
            case "paid":
            case "đã giao":
                return "text-green-600 bg-green-100";
            case "cancelled":
            case "đã huỷ":
                return "text-red-600 bg-red-100";
            default:
                return "text-gray-600 bg-gray-100";
        }
    };

    const handleUpdate = (id) => {
        axios
            .put(`http://localhost:8002/api/orders/${id}`, { status: newStatus })
            .then((res) => {
                // Cập nhật đơn hàng trong danh sách
                setOrders((prev) =>
                    prev.map((order) => (order.id === id ? { ...order, status: newStatus } : order))
                );
                setEditingOrderId(null);
                setNewStatus("");
            })
            .catch((err) => console.error("Lỗi cập nhật đơn hàng:", err));
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">📦 Danh sách đơn hàng</h2>

            {orders.length === 0 ? (
                <p className="text-gray-500">Chưa có đơn hàng nào.</p>
            ) : (
                orders.map((order) => (
                    <div
                        key={order.id}
                        className="bg-white rounded-xl shadow-md p-4 mb-6 border border-gray-200"
                    >
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-xl font-semibold text-orange-600">
                                Đơn hàng #{order.id}
                            </h3>
                            <span className="text-red-600 whitespace-nowrap text-lg font-semibold">
                                Tổng tiền:{" "}
                                {order.totalAmount
                                    ? order.totalAmount.toLocaleString("vi-VN") + " đ"
                                    : "N/A"}
                            </span>
                        </div>

                        <p className="text-gray-700 mb-1">👤 User ID: {order.userId}</p>

                        <p className="mb-3">
                            📝 Trạng thái:{" "}
                            <span
                                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}
                            >
                                {order.status?.toUpperCase() || "ĐANG XỬ LÝ"}
                            </span>
                        </p>

                        {/* Danh sách sản phẩm */}
                        <ul className="divide-y divide-gray-200 text-gray-800">
                            {order.items.map((item) => (
                                <li key={item.id} className="py-2">
                                    🛒 <span className="font-semibold">{item.productName}</span>
                                    {" — "}
                                    SL: <span className="font-medium">{item.quantity}</span>
                                    {" — "}
                                    Giá:{" "}
                                    <span className="text-red-600 font-medium text-lg">
                                        {item.productPrice?.toLocaleString("vi-VN") || 0} đ
                                    </span>
                                </li>
                            ))}
                        </ul>

                        {editingOrderId === order.id ? (
                            <div className="mt-4">
                                <select
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                    className="border rounded px-3 py-1 mr-2"
                                >
                                    <option value="">-- Chọn trạng thái --</option>
                                    <option value="pending">Đang xử lý</option>
                                    <option value="paid">Đã giao</option>
                                    <option value="cancelled">Đã huỷ</option>
                                </select>
                                <button
                                    onClick={() => handleUpdate(order.id)}
                                    className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
                                >
                                    Cập nhật
                                </button>
                                <button
                                    onClick={() => setEditingOrderId(null)}
                                    className="ml-2 text-gray-600 hover:text-black"
                                >
                                    Huỷ
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => {
                                    setEditingOrderId(order.id);
                                    setNewStatus(order.status || "");
                                }}
                                className="mt-4 text-blue-600 hover:underline"
                            >
                                ✏️ Cập nhật trạng thái
                            </button>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}
