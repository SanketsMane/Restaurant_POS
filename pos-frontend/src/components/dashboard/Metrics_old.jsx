import React from 'react';
import { useDashboardData } from "../../hooks/useDashboardData.js";

function Metrics() {
    const { metrics, loading, error, refetch } = useDashboardData();

    if (loading) {
        return (
            <div className="container mx-auto py-2 px-6 md:px-4">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto py-2 px-6 md:px-4">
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

    const metricsData = metrics.metrics || [
        { title: "Total Revenue", value: `₹${metrics.totalRevenue?.toFixed(2) || "0.00"}`, percentage: "8%", color: "#025cca", isIncrease: true },
        { title: "Total Orders", value: metrics.totalOrders?.toString() || "0", percentage: "12%", color: "#02ca3a", isIncrease: true },
        { title: "Total Customers", value: metrics.totalCustomers?.toString() || "0", percentage: "5%", color: "#f6b100", isIncrease: true },
        { title: "Active Tables", value: metrics.activeTables?.toString() || "0", percentage: "3%", color: "#be3e3f", isIncrease: false },
    ];

    const inProgressOrders = metrics.statusCounts?.['In Progress'] || 0;
    const completedOrders = metrics.statusCounts?.['Completed'] || 0;
    const pendingOrders = metrics.statusCounts?.['Pending'] || 0;

    const itemsData = [
        { title: "In Progress", value: inProgressOrders.toString(), percentage: "15%", color: "#f6b100" },
        { title: "Completed", value: completedOrders.toString(), percentage: "25%", color: "#02ca3a" },
        { title: "Pending", value: pendingOrders.toString(), percentage: "10%", color: "#be3e3f" },
        { title: "Recent Orders", value: metrics.recentOrders?.toString() || "0", percentage: "8%", color: "#025cca" },
    ];

    return (
        <div className="container mx-auto py-2 px-6 md:px-4">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="font-semibold text-[#f5f5f5] text-xl">Overall Performance</h2>
                    <p className="text-sm text-[#ababab]">Track your restaurant's performance in real-time.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={refetch}
                        className="flex items-center gap-2 px-4 py-2 rounded-md text-[#f5f5f5] bg-[#1a1a1a] hover:bg-[#262626]"
                    >
                        🔄 Refresh
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-md text-[#f5f5f5] bg-[#1a1a1a]">
                        Real-time Data
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    </button>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-4 gap-4">
            <div className="mt-6 grid grid-cols-4 gap-4">
                {metricsData.map((metric, index) => {
                    return (
                        <div
                            key={index}
                            className="shadow-sm rounded-lg p-4"
                            style={{ backgroundColor: metric.color }}
                        >
                            <div className="flex justify-between items-center">
                                <p className="font-medium text-xs text-[#f5f5f5]">
                                    {metric.title}
                                </p>
                                <div className="flex items-center gap-1">
                                    <svg
                                        className="w-3 h-3"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        fill="none"
                                        style={{ color: metric.isIncrease ? "#f5f5f5" : "red" }}
                                    >
                                        <path
                                            d={metric.isIncrease ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
                                        />
                                    </svg>
                                    <p
                                        className="font-medium text-xs"
                                        style={{ color: metric.isIncrease ? "#f5f5f5" : "red" }}
                                    >
                                        {metric.percentage}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-1 font-semibold text-2xl text-[#f5f5f5]">
                                {metric.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            <div className="flex flex-col justify-between mt-12">
                <div>
                    <h2 className="font-semibold text-[#f5f5f5] text-xl">
                        Order Status Overview
                    </h2>
                    <p className="text-sm text-[#ababab]">
                        Real-time order status and progress tracking
                    </p>
                </div>

                <div className="mt-6 grid grid-cols-4 gap-4">
                    {
                        itemsData.map((item, index) => {
                            return (
                                <div key={index} className="shadow-sm rounded-lg p-4" style={{ backgroundColor: item.color }}>
                                    <div className="flex justify-between items-center">
                                        <p className="font-medium text-xs text-[#f5f5f5]">{item.title}</p>
                                        <div className="flex items-center gap-1">
                                            <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4" fill="none">
                                                <path d="M5 15l7-7 7 7" />
                                            </svg>
                                            <p className="font-medium text-xs text-[#f5f5f5]">{item.percentage}</p>
                                        </div>
                                    </div>
                                    <p className="mt-1 font-semibold text-2xl text-[#f5f5f5]">{item.value}</p>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    );
}

export default Metrics;