import React from 'react';
import {GrUpdate} from "react-icons/gr";
import { useDashboardData } from "../../hooks/useDashboardData.js";

function RecentOrders() {
    const { recentOrdersList, loading, error, refetch } = useDashboardData();

    const handleStatusChange = () => {};

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            const date = new Date(dateString);
            return date.toLocaleString();
        } catch {
            return 'N/A';
        }
    };

    if (loading) {
        return (
            <div className="container mx-auto bg-[#262626] p-4 rounded-lg">
                <h2 className="text-[#f5f5f5] text-xl font-semibold mb-4">
                    Recent Orders
                </h2>
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto bg-[#262626] p-4 rounded-lg">
                <h2 className="text-[#f5f5f5] text-xl font-semibold mb-4">
                    Recent Orders
                </h2>
                <div className="flex flex-col justify-center items-center h-64">
                    <p className="text-red-500 mb-4">Error: {error}</p>
                    <button 
                        onClick={refetch}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto bg-[#262626] p-4 rounded-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[#f5f5f5] text-xl font-semibold">
                    Recent Orders ({recentOrdersList.length})
                </h2>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={refetch}
                        className="flex items-center gap-2 px-3 py-1 rounded-md text-[#f5f5f5] bg-[#1a1a1a] hover:bg-[#333] text-sm"
                    >
                        🔄 Refresh
                    </button>
                    <div className="flex items-center gap-2 text-sm text-green-400">
                        Real-time
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-[#f5f5f5]">
                    <thead className="bg-[#333] text-[#ababab]">
                    <tr>
                        <th className="p-3">Order ID</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Date & Time</th>
                        <th className="p-3">Items</th>
                        <th className="p-3">Table No</th>
                        <th className="p-3">Total</th>
                        <th className="p-3 text-center">Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {recentOrdersList.length === 0 ? (
                        <tr>
                            <td colSpan="8" className="p-8 text-center text-[#ababab]">
                                No recent orders found
                            </td>
                        </tr>
                    ) : (
                        recentOrdersList.map((order, index) => (
                            <tr
                                key={order.id || index}
                                className="border-b border-gray-600 hover:bg-[#333]"
                            >
                                <td className="p-4">#{order.id || 'N/A'}</td>
                                <td className="p-4">{order.customerDetails?.name || 'Guest'}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        order.orderStatus === "Completed" ? "bg-green-500 text-white" :
                                        order.orderStatus === "In Progress" ? "bg-yellow-500 text-black" :
                                        order.orderStatus === "Pending" ? "bg-red-500 text-white" :
                                        "bg-gray-500 text-white"
                                    }`}>
                                        {order.orderStatus || 'Unknown'}
                                    </span>
                                </td>
                                <td className="p-4">{formatDate(order.orderDate)}</td>
                                <td className="p-4">{order.items?.length || 0} Items</td>
                                <td className="p-4">Table - {order.tableNumber || 'N/A'}</td>
                                <td className="p-4">₹{(order.bills?.totalWithTax || order.bills?.total || 0).toFixed(2)}</td>
                                <td className="p-4 text-center">
                                    <button className="text-blue-400 hover:text-blue-500 transition">
                                        <GrUpdate size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default RecentOrders;