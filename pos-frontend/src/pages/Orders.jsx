import React, {useState} from 'react';
import BottomNav from "../components/shared/BottomNav.jsx";
import OrderCard from "../components/orders/OrderCard.jsx";
import BackButton from "../components/shared/BackButton.jsx";
import { useOrdersData } from "../hooks/useOrdersData.js";

function Orders() {
    const [status, setStatus] = useState("All");
    const { orders, loading, error, refetch, getOrdersByStatus, getOrderCounts } = useOrdersData();
    
    const filteredOrders = getOrdersByStatus(status);
    const orderCounts = getOrderCounts();

    if (loading && orders.length === 0) {
        return (
            <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden">
                <div className="flex justify-center items-center h-full">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
                </div>
            </section>
        );
    }

    if (error && orders.length === 0) {
        return (
            <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden">
                <div className="flex flex-col justify-center items-center h-full">
                    <p className="text-red-500 mb-4">Error: {error}</p>
                    <button 
                        onClick={refetch}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        Retry
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden">
            <div className="flex justify-between items-center px-10 py-4">
                <div className="flex items-center gap-4">
                    <BackButton />
                    <h1 className="text-[#f5f5f5] text-2xl font-bold tracking-wide">Orders</h1>
                    <div className="flex items-center gap-2 ml-4">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-[#ababab] text-sm">Live ({orders.length})</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={refetch}
                        className="px-3 py-2 bg-[#383838] text-[#f5f5f5] rounded-lg hover:bg-[#4a4a4a] transition-colors"
                    >
                        🔄 Refresh
                    </button>
                    <div className="flex items-center justify-around gap-4">
                        <button 
                            onClick={() => setStatus("All")} 
                            className={`text-[#ababab] text-lg ${status === "All" && "bg-[#383838] rounded-lg px-5 py-2"} rounded-lg px-5 py-2 font-semibold`}
                        >
                            All ({orderCounts.all})
                        </button>
                        <button 
                            onClick={() => setStatus("pending")} 
                            className={`text-[#ababab] text-lg ${status === "pending" && "bg-[#383838] rounded-lg px-5 py-2"} rounded-lg px-5 py-2 font-semibold`}
                        >
                            Pending ({orderCounts.pending})
                        </button>
                        <button 
                            onClick={() => setStatus("progress")} 
                            className={`text-[#ababab] text-lg ${status === "progress" && "bg-[#383838] rounded-lg px-5 py-2"} rounded-lg px-5 py-2 font-semibold`}
                        >
                            In Progress ({orderCounts.progress})
                        </button>
                        <button 
                            onClick={() => setStatus("ready")} 
                            className={`text-[#ababab] text-lg ${status === "ready" && "bg-[#383838] rounded-lg px-5 py-2"} rounded-lg px-5 py-2 font-semibold`}
                        >
                            Ready ({orderCounts.ready})
                        </button>
                        <button 
                            onClick={() => setStatus("complete")} 
                            className={`text-[#ababab] text-lg ${status === "complete" && "bg-[#383838] rounded-lg px-5 py-2"} rounded-lg px-5 py-2 font-semibold`}
                        >
                            Completed ({orderCounts.complete})
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap gap-6 px-16 py-4 overflow-y-scroll h-[calc(100vh-5rem-10rem)] scrollbar-hide">
                {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                        <OrderCard key={order.id} order={order} onOrderUpdate={refetch} />
                    ))
                ) : (
                    <div className="w-full flex flex-col items-center justify-center h-64">
                        <p className="text-[#ababab] text-lg mb-4">
                            {status === "All" ? "No orders found" : `No ${status} orders found`}
                        </p>
                        {error && (
                            <button 
                                onClick={refetch}
                                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                            >
                                Retry
                            </button>
                        )}
                    </div>
                )}
            </div>
            <BottomNav />
        </section>
    );
}

export default Orders;