import API from "../../../utils/api";

// Create a new order
export const createOrder = async (formData) => {
  try {
    const response = await API.post("/orders", formData);
    return { data: response.data, status: response.status };
  } catch (error) {
    throw { data: error.response?.data, status: error.response?.status };
  }
};

// Get all orders
export const getOrders = async () => {
  try {
    const response = await API.get("/orders");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get order by ID
export const getOrderById = async (orderId) => {
  try {
    const response = await API.get(`/orders/${orderId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get orders by status
export const getOrdersByStatus = async (status) => {
  try {
    const response = await API.get(`/orders?status=${status}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get orders by customer ID
export const getOrdersByCustomer = async (customerId) => {
  try {
    const response = await API.get(`/orders?customerId=${customerId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get recent orders (from a specific date)
export const getRecentOrders = async (fromDate) => {
  try {
    const response = await API.get(`/orders?orderDate_gte=${fromDate}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get high value orders
export const getHighValueOrders = async (minTotal = 200) => {
  try {
    const response = await API.get(`/orders?total_gte=${minTotal}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Sort orders by date
export const sortOrdersByDate = async (order = "desc") => {
  try {
    const response = await API.get(`/orders?_sort=orderDate&_order=${order}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Update order status
export const updateOrderStatus = async (orderId, updates) => {
  try {
    const response = await API.patch(`/orders/${orderId}`, updates);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Mark order as delivered
export const markOrderDelivered = async (orderId, deliveryDetails) => {
  try {
    const response = await API.patch(`/orders/${orderId}`, deliveryDetails);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Cancel order
export const cancelOrder = async (orderId, cancelDetails) => {
  try {
    const response = await API.patch(`/orders/${orderId}`, cancelDetails);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Delete order
export const deleteOrder = async (orderId) => {
  try {
    const response = await API.delete(`/orders/${orderId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};
