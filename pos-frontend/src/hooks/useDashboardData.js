import { useState, useEffect } from 'react';
import { getDashboardMetrics, getRecentOrders } from '../https/index.js';

export const useDashboardData = (refreshInterval = 30000) => {
    const [metrics, setMetrics] = useState({
        totalRevenue: 0,
        totalOrders: 0,
        totalCustomers: 0,
        activeTables: 0,
        statusCounts: {},
        recentOrders: 0
    });
    const [recentOrdersList, setRecentOrdersList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError(null);

            // Fetch dashboard metrics
            const metricsResponse = await getDashboardMetrics();
            if (metricsResponse.data) {
                setMetrics({
                    totalRevenue: metricsResponse.data.totalRevenue || 0,
                    totalOrders: metricsResponse.data.totalOrders || 0,
                    totalCustomers: metricsResponse.data.totalCustomers || 0,
                    activeTables: metricsResponse.data.totalTables || 0,
                    statusCounts: metricsResponse.data.statusCounts || {},
                    recentOrders: metricsResponse.data.recentOrders || 0,
                    metrics: metricsResponse.data.metrics || []
                });
            }

            // Fetch recent orders
            const ordersResponse = await getRecentOrders(10);
            if (ordersResponse.data) {
                setRecentOrdersList(ordersResponse.data);
            }

        } catch (err) {
            console.error('Error fetching dashboard data:', err);
            setError(err.message || 'Failed to fetch dashboard data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Initial fetch
        fetchDashboardData();

        // Set up interval for real-time updates
        const interval = setInterval(fetchDashboardData, refreshInterval);

        // Cleanup interval on component unmount
        return () => clearInterval(interval);
    }, [refreshInterval]);

    return {
        metrics,
        recentOrdersList,
        loading,
        error,
        refetch: fetchDashboardData
    };
};
