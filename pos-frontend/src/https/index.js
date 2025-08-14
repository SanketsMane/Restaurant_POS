import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    }
});

// API Endpoints
export const login = (data) => api.post("/api/user/login", data)
export const register = (data) => api.post("/api/user/register", data)
export const getUserData = () => api.get("/api/user")
export const logout = () => api.post("/api/user/logout")
export const addTable = (data) => api.post("/api/table", data)
export const getTables = () => api.get("/api/table")
export const createOrderRazorpay = (data) => api.post("/api/payment/create-order", data)
export const verifyPaymentRazorpay = (data) => api.post("/api/payment/verify-payment", data)
export const createOrder = (data) => api.post("/api/order", data)
export const getOrders = () => api.get("/api/order")
export const updateOrderStatus = (id, data) => api.put(`/api/order/${id}`, data)

// Category APIs
export const getCategories = () => api.get("/api/categories")
export const getActiveCategories = () => api.get("/api/categories/active")
export const createCategory = (data) => api.post("/api/categories", data)
export const updateCategory = (id, data) => api.put(`/api/categories/${id}`, data)
export const deleteCategory = (id) => api.delete(`/api/categories/${id}`)
export const toggleCategoryStatus = (id) => api.patch(`/api/categories/${id}/toggle-status`)

// Dish APIs
export const getDishes = () => api.get("/api/dishes")
export const getAvailableDishes = () => api.get("/api/dishes/available")
export const getDishesByCategory = (categoryId) => api.get(`/api/dishes/category/${categoryId}`)
export const createDish = (data) => api.post("/api/dishes", data)
export const updateDish = (id, data) => api.put(`/api/dishes/${id}`, data)
export const deleteDish = (id) => api.delete(`/api/dishes/${id}`)
export const toggleDishAvailability = (id) => api.patch(`/api/dishes/${id}/toggle-availability`)

// Dashboard APIs
export const getDashboardMetrics = () => api.get("/api/dashboard/metrics")
export const getRecentOrders = (limit = 10) => api.get(`/api/dashboard/recent-orders?limit=${limit}`)
