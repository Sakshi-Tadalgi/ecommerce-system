import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getTotalProducts,
  getTotalOrders,
  getTotalCustomers,
  getSalesSummary,
  getRecentOrders,
  getLowStockProducts,
  getVIPCustomers,
  getFeaturedProducts,
} from "./dashboard.service";

// Fetch core dashboard metrics
export const fetchDashboardMetricsAction = createAsyncThunk(
  "dashboard/fetchMetrics",
  async (_, { rejectWithValue }) => {
    try {
      const [products, orders, customers, revenue] = await Promise.all([
        getTotalProducts(),
        getTotalOrders(),
        getTotalCustomers(),
        getSalesSummary(),
      ]);

      return {
        totalProducts: products.count,
        totalOrders: orders.count,
        totalCustomers: customers.count,
        totalRevenue: revenue.totalRevenue,
      };
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch dashboard metrics" }
      );
    }
  }
);

// Fetch recent orders
export const fetchRecentOrdersAction = createAsyncThunk(
  "dashboard/fetchRecentOrders",
  async (fromDate, { rejectWithValue }) => {
    try {
      const response = await getRecentOrders(fromDate);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch recent orders" }
      );
    }
  }
);

// Fetch low stock products
export const fetchLowStockProductsAction = createAsyncThunk(
  "dashboard/fetchLowStockProducts",
  async (threshold = 50, { rejectWithValue }) => {
    try {
      const response = await getLowStockProducts(threshold);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch low stock products" }
      );
    }
  }
);

// Fetch VIP customers
export const fetchVIPCustomersAction = createAsyncThunk(
  "dashboard/fetchVIPCustomers",
  async (minSpent = 5000, { rejectWithValue }) => {
    try {
      const response = await getVIPCustomers(minSpent);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch VIP customers" }
      );
    }
  }
);

// Fetch featured products
export const fetchFeaturedProductsAction = createAsyncThunk(
  "dashboard/fetchFeaturedProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getFeaturedProducts();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch featured products" }
      );
    }
  }
);
