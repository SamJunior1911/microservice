import React, { useEffect, useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { FaUsers, FaBoxOpen, FaShoppingCart, FaTags } from "react-icons/fa";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

// Hàm chuyển tháng từ 1 số thành tên
const getMonthName = (monthNumber: number) => {
    return new Date(2000, monthNumber - 1).toLocaleString("default", { month: "short" });
};

export default function Dashboard1() {
    const [totalProducts, setTotalProducts] = useState<number | null>(null);
    const [totalUsers, setTotalUsers] = useState<number | null>(null);
    const [totalCategories, setTotalCategories] = useState<number | null>(null);
    const [totalOrders, setTotalOrders] = useState<number | null>(null);
    const [monthlyData, setMonthlyData] = useState<any[]>([]);

    useEffect(() => {
        fetch("http://localhost:8000/products")
            .then((res) => res.json())
            .then((data) => setTotalProducts(data.length))
            .catch((error) => console.error("Lỗi khi lấy sản phẩm:", error));
    }, []);

    useEffect(() => {
        fetch("http://localhost:8006/users")
            .then((res) => res.json())
            .then((data) => setTotalUsers(data.length))
            .catch((error) => console.error("Lỗi khi lấy người dùng:", error));
    }, []);

    useEffect(() => {
        fetch("http://localhost:8007/category")
            .then((res) => res.json())
            .then((data) => setTotalCategories(data.length))
            .catch((error) => console.error("Lỗi khi lấy danh mục:", error));
    }, []);

    useEffect(() => {
        fetch("http://localhost:8002/api/orders/listorder")
            .then((res) => res.json())
            .then((orders) => {
                setTotalOrders(orders.length);

                // Tạo thống kê đơn hàng theo tháng
                const monthlyCounts: { [key: string]: number } = {};
                orders.forEach((order: any) => {
                    const date = new Date(order.createdAt);
                    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
                    monthlyCounts[key] = (monthlyCounts[key] || 0) + 1;
                });

                // Sắp xếp và chuẩn hóa dữ liệu cho biểu đồ
                const chartData = Object.keys(monthlyCounts)
                    .sort()
                    .map((key) => {
                        const [year, month] = key.split("-");
                        return {
                            name: `${getMonthName(parseInt(month))} ${year}`,
                            đơn: monthlyCounts[key],
                        };
                    });

                setMonthlyData(chartData);
            })
            .catch((error) => console.error("Lỗi khi lấy đơn hàng:", error));
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-indigo-700">Bảng điều khiển</h1>

            {/* Thống kê tổng */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Tổng sản phẩm */}
                <Card className="rounded-2xl shadow-sm">
                    <CardContent className="p-4 flex items-center space-x-4">
                        <FaBoxOpen className="text-indigo-600 text-2xl" />
                        <div>
                            <p className="text-gray-500 text-sm">Tổng sản phẩm</p>
                            <p className="text-xl font-bold">{totalProducts ?? "..."}</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Người dùng */}
                <Card className="rounded-2xl shadow-sm">
                    <CardContent className="p-4 flex items-center space-x-4">
                        <FaUsers className="text-green-600 text-2xl" />
                        <div>
                            <p className="text-gray-500 text-sm">Người dùng</p>
                            <p className="text-xl font-bold">{totalUsers ?? "..."}</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Đơn hàng */}
                <Card className="rounded-2xl shadow-sm">
                    <CardContent className="p-4 flex items-center space-x-4">
                        <FaShoppingCart className="text-orange-600 text-2xl" />
                        <div>
                            <p className="text-gray-500 text-sm">Đơn hàng</p>
                            <p className="text-xl font-bold">{totalOrders ?? "..."}</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Danh mục */}
                <Card className="rounded-2xl shadow-sm">
                    <CardContent className="p-4 flex items-center space-x-4">
                        <FaTags className="text-purple-600 text-2xl" />
                        <div>
                            <p className="text-gray-500 text-sm">Danh mục</p>
                            <p className="text-xl font-bold">{totalCategories ?? "..."}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Biểu đồ đơn hàng theo tháng */}
            <Card className="rounded-2xl shadow-sm">
                <CardContent className="p-4">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Thống kê đơn hàng theo tháng</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="đơn"
                                stroke="#6366f1"
                                strokeWidth={3}
                                dot={{ r: 5 }}
                                activeDot={{ r: 8 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}
