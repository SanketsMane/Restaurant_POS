import { useState, useEffect, useCallback } from 'react';
import { getOrders } from '../https/index.js';

export const useOrdersData = (refreshInterval = 10000) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchOrders = useCallback(async () => {
        try {
            setError(null);
            const response = await getOrders();
            console.log('Orders fetched:', response.data);
            
            // Sort orders by creation date (newest first)
            const sortedOrders = response.data.sort((a, b) => 
                new Date(b.orderDate) - new Date(a.orderDate)
            );
            
            setOrders(sortedOrders);
        } catch (err) {
            console.error('Error fetching orders:', err);
            setError(err.response?.data?.message || err.message || 'Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    }, []);

    const refetch = useCallback(() => {
        setLoading(true);
        fetchOrders();
    }, [fetchOrders]);

    useEffect(() => {
        fetchOrders();
        
        // Set up auto-refresh
        const interval = setInterval(fetchOrders, refreshInterval);
        
        return () => clearInterval(interval);
    }, [fetchOrders, refreshInterval]);

    // Filter orders by status
    const getOrdersByStatus = useCallback((status) => {
        if (status === 'All') return orders;
        
        const statusMap = {
            'progress': 'In Progress',
            'ready': 'Ready',
            'complete': 'Completed',
            'pending': 'Pending'
        };
        
        return orders.filter(order => 
            order.orderStatus === statusMap[status] || order.orderStatus === status
        );
    }, [orders]);

    // Get order counts by status
    const getOrderCounts = useCallback(() => {
        const counts = {
            all: orders.length,
            pending: 0,
            progress: 0,
            ready: 0,
            complete: 0
        };

        orders.forEach(order => {
            const status = order.orderStatus?.toLowerCase();
            if (status === 'pending') counts.pending++;
            else if (status === 'in progress') counts.progress++;
            else if (status === 'ready') counts.ready++;
            else if (status === 'completed') counts.complete++;
        });

        return counts;
    }, [orders]);

    return {
        orders,
        loading,
        error,
        refetch,
        getOrdersByStatus,
        getOrderCounts
    };
};
