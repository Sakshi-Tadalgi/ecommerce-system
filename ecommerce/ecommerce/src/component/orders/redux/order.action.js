import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createOrder,
  getOrders,
  getOrderById,
  getOrdersByStatus,
  getOrdersByCustomer,
  getRecentOrders,
  getHighValueOrders,
  sortOrdersByDate,
  updateOrderStatus,
  markOrderDelivered,
  cancelOrder,
  deleteOrder,
} from "./order.service";

// Create Order
export const createOrderAction = createAsyncThunk(
  "order/createOrder",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await createOrder(formData);
      return { data: response.data, status: response.status };
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to create order" }
      );
    }
  }
);

// Fetch All Orders
export const fetchOrdersAction = createAsyncThunk(
  "order/fetchOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getOrders();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch orders" }
      );
    }
  }
);

// Fetch Order by ID
export const fetchOrderByIdAction = createAsyncThunk(
  "order/fetchOrderById",
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await getOrderById(orderId);
      return response.data;
    } catch (err) {
      return rejectWithValue(err?.data || { message: "Failed to fetch order" });
    }
  }
);

// Fetch Orders by Status
export const fetchOrdersByStatusAction = createAsyncThunk(
  "order/fetchByStatus",
  async (status, { rejectWithValue }) => {
    try {
      const response = await getOrdersByStatus(status);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch orders by status" }
      );
    }
  }
);

// Fetch Orders by Customer
export const fetchOrdersByCustomerAction = createAsyncThunk(
  "order/fetchByCustomer",
  async (customerId, { rejectWithValue }) => {
    try {
      const response = await getOrdersByCustomer(customerId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch orders by customer" }
      );
    }
  }
);

// Fetch Recent Orders
export const fetchRecentOrdersAction = createAsyncThunk(
  "order/fetchRecent",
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

// Fetch High Value Orders
export const fetchHighValueOrdersAction = createAsyncThunk(
  "order/fetchHighValue",
  async (minTotal = 200, { rejectWithValue }) => {
    try {
      const response = await getHighValueOrders(minTotal);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch high value orders" }
      );
    }
  }
);

// Sort Orders by Date
export const sortOrdersByDateAction = createAsyncThunk(
  "order/sortByDate",
  async (order = "desc", { rejectWithValue }) => {
    try {
      const response = await sortOrdersByDate(order);
      return response.data;
    } catch (err) {
      return rejectWithValue(err?.data || { message: "Failed to sort orders" });
    }
  }
);

// Update Order Status
export const updateOrderStatusAction = createAsyncThunk(
  "order/updateStatus",
  async ({ orderId, updates }, { rejectWithValue }) => {
    try {
      const response = await updateOrderStatus(orderId, updates);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to update order status" }
      );
    }
  }
);

// Mark Order as Delivered
export const markOrderDeliveredAction = createAsyncThunk(
  "order/markDelivered",
  async ({ orderId, deliveryDetails }, { rejectWithValue }) => {
    try {
      const response = await markOrderDelivered(orderId, deliveryDetails);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to mark order as delivered" }
      );
    }
  }
);

// Cancel Order
export const cancelOrderAction = createAsyncThunk(
  "order/cancelOrder",
  async ({ orderId, cancelDetails }, { rejectWithValue }) => {
    try {
      const response = await cancelOrder(orderId, cancelDetails);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to cancel order" }
      );
    }
  }
);

// Delete Order
export const deleteOrderAction = createAsyncThunk(
  "order/deleteOrder",
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await deleteOrder(orderId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to delete order" }
      );
    }
  }
);
