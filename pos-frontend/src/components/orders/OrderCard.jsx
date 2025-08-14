import React, { useState } from 'react';
import {FaCheckDouble, FaCircle, FaClock, FaUtensils, FaCheck} from "react-icons/fa";
import { updateOrderStatus } from "../../https/index.js";

function OrderCard({ order, onOrderUpdate }) {
    const [isUpdating, setIsUpdating] = useState(false);
    const [showStatusMenu, setShowStatusMenu] = useState(false);

    if (!order) return null;

    const getStatusConfig = (status) => {
        const configs = {
            'Pending': {
                color: 'text-yellow-600',
                bgColor: 'bg-[#4a3d1a]',
                icon: FaClock,
                text: 'Pending',
                description: 'Waiting to start'
            },
            'In Progress': {
                color: 'text-blue-600',
                bgColor: 'bg-[#1a2e4a]',
                icon: FaUtensils,
                text: 'In Progress',
                description: 'Being prepared'
            },
            'Ready': {
                color: 'text-green-600',
                bgColor: 'bg-[#2e4a40]',
                icon: FaCheckDouble,
                text: 'Ready',
                description: 'Ready to serve'
            },
            'Completed': {
                color: 'text-green-800',
                bgColor: 'bg-[#1a4a1a]',
                icon: FaCheck,
                text: 'Completed',
                description: 'Order delivered'
            }
        };
        return configs[status] || configs['Pending'];
    };

    const statusConfig = getStatusConfig(order.orderStatus);
    const StatusIcon = statusConfig.icon;

    const handleStatusUpdate = async (newStatus) => {
        if (isUpdating) return;
        
        setIsUpdating(true);
        try {
            await updateOrderStatus(order.id, {
                orderStatus: newStatus
            });
            setShowStatusMenu(false);
            if (onOrderUpdate) {
                onOrderUpdate();
            }
        } catch (error) {
            console.error('Error updating order status:', error);
            alert('Failed to update order status');
        } finally {
            setIsUpdating(false);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit'
        };
        return date.toLocaleDateString('en-US', options);
    };

    const getCustomerInitials = (name) => {
        if (!name) return 'UN';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const calculateTotal = () => {
        if (order.bills?.totalWithTax) {
            return order.bills.totalWithTax;
        }
        if (order.bills?.total) {
            return order.bills.total;
        }
        if (order.items) {
            return order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        }
        return 0;
    };

    const getTotalItems = () => {
        if (order.items) {
            return order.items.reduce((total, item) => total + item.quantity, 0);
        }
        return 0;
    };

    const statusOptions = ['Pending', 'In Progress', 'Ready', 'Completed'];

    return (
        <div className="w-[500px] bg-[#262626] p-4 rounded-lg mb-4 relative">
            <div className="flex items-center gap-5">
                <button className="bg-[#f6b100] p-2 text-xl font-bold rounded-lg min-w-[48px] h-[48px] flex items-center justify-center">
                    {getCustomerInitials(order.customerDetails?.name)}
                </button>
                <div className="flex items-center justify-between w-[100%]">
                    <div className="flex flex-col items-start gap-1">
                        <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">
                            Order #{order.id?.slice(-6) || 'N/A'}
                        </h1>
                        <p className="text-[#ababab] text-sm">
                            {order.table?.name || '#Unknown'} / {order.customerDetails?.name || 'Unknown Customer'}
                        </p>
                        {order.customerDetails?.phone && (
                            <p className="text-[#ababab] text-xs">
                                📞 {order.customerDetails.phone}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <div className="relative">
                            <button 
                                onClick={() => setShowStatusMenu(!showStatusMenu)}
                                disabled={isUpdating}
                                className={`${statusConfig.color} ${statusConfig.bgColor} p-2 rounded-lg transition-all hover:opacity-80 ${isUpdating ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                <StatusIcon className="inline mr-2"/>
                                {isUpdating ? 'Updating...' : statusConfig.text}
                            </button>
                            
                            {showStatusMenu && !isUpdating && (
                                <div className="absolute right-0 top-full mt-2 bg-[#383838] rounded-lg shadow-lg z-10 min-w-[150px]">
                                    {statusOptions.map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => handleStatusUpdate(status)}
                                            className={`block w-full text-left px-4 py-2 text-[#f5f5f5] hover:bg-[#4a4a4a] first:rounded-t-lg last:rounded-b-lg ${
                                                status === order.orderStatus ? 'bg-[#4a4a4a]' : ''
                                            }`}
                                        >
                                            {status}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <p className="text-[#ababab] text-sm">
                            <FaCircle className={`inline mr-2 ${statusConfig.color}`}/> 
                            {statusConfig.description}
                        </p>
                    </div>
                </div>
            </div>
            
            <div className="flex items-center justify-between mt-4 text-[#ababab]">
                <p>{formatDate(order.orderDate)}</p>
                <p>{getTotalItems()} Items</p>
                {order.customerDetails?.guests && (
                    <p>👥 {order.customerDetails.guests} Guests</p>
                )}
            </div>
            
            {order.items && order.items.length > 0 && (
                <div className="mt-3">
                    <p className="text-[#ababab] text-sm mb-2">Items:</p>
                    <div className="max-h-20 overflow-y-auto">
                        {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between text-[#ababab] text-xs mb-1">
                                <span>{item.name} x{item.quantity}</span>
                                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            <hr className="w-full mt-4 border-t-2 border-gray-500"/>
            <div className="flex items-center justify-between mt-4">
                <h1 className="text-[#f5f5f5] text-lg font-semibold">Total</h1>
                <p className="text-[#f5f5f5] text-lg font-semibold">₹{calculateTotal().toFixed(2)}</p>
            </div>

            {/* Close menu when clicking outside */}
            {showStatusMenu && (
                <div 
                    className="fixed inset-0 z-5" 
                    onClick={() => setShowStatusMenu(false)}
                />
            )}
        </div>
    );
}

export default OrderCard;