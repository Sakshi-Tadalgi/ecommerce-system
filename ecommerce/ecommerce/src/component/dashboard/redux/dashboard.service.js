import API from "../../../utils/api";

// Get total number of products
export const getTotalProducts = async () => {
  try {
    const response = await API.get("/products");
    return { count: response.data.length };
  } catch (error) {
    throw error;
  }
};

// Get total number of orders
export const getTotalOrders = async () => {
  try {
    const response = await API.get("/orders");
    return { count: response.data.length };
  } catch (error) {
    throw error;
  }
};

// Get total number of customers
export const getTotalCustomers = async () => {
  try {
    const response = await API.get("/customers");
    return { count: response.data.length };
  } catch (error) {
    throw error;
  }
};

// Get recent orders (last 7 days)
export const getRecentOrders = async (fromDate) => {
  try {
    const response = await API.get(`/orders?orderDate_gte=${fromDate}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get low stock products
export const getLowStockProducts = async (threshold = 50) => {
  try {
    const response = await API.get(`/products?stock_lte=${threshold}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get high value customers
export const getVIPCustomers = async (minSpent = 5000) => {
  try {
    const response = await API.get(`/customers?totalSpent_gte=${minSpent}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get sales summary (total revenue)
export const getSalesSummary = async () => {
  try {
    const response = await API.get("/orders");
    const totalRevenue = response.data.reduce(
      (sum, order) => sum + order.total,
      0
    );
    return { totalRevenue };
  } catch (error) {
    throw error;
  }
};

// Get featured products
export const getFeaturedProducts = async () => {
  try {
    const response = await API.get("/products?featured=true");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};
