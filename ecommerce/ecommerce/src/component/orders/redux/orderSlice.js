import { createSlice } from "@reduxjs/toolkit";
import {
  createOrderAction,
  fetchOrdersAction,
  fetchOrderByIdAction,
  fetchOrdersByStatusAction,
  fetchOrdersByCustomerAction,
  fetchRecentOrdersAction,
  fetchHighValueOrdersAction,
  sortOrdersByDateAction,
  updateOrderStatusAction,
  markOrderDeliveredAction,
  cancelOrderAction,
  deleteOrderAction,
} from "./order.action";

const initialState = {
  orders: [],
  order: null,
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create Order
      .addCase(createOrderAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrderAction.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload.data;
      })
      .addCase(createOrderAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch All Orders
      .addCase(fetchOrdersAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrdersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Order by ID
      .addCase(fetchOrderByIdAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderByIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload;
      })
      .addCase(fetchOrderByIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Orders by Status
      .addCase(fetchOrdersByStatusAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersByStatusAction.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrdersByStatusAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Orders by Customer
      .addCase(fetchOrdersByCustomerAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersByCustomerAction.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrdersByCustomerAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Recent Orders
      .addCase(fetchRecentOrdersAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecentOrdersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchRecentOrdersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch High Value Orders
      .addCase(fetchHighValueOrdersAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHighValueOrdersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchHighValueOrdersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Sort Orders by Date
      .addCase(sortOrdersByDateAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sortOrdersByDateAction.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(sortOrdersByDateAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Order Status
      .addCase(updateOrderStatusAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrderStatusAction.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload;
      })
      .addCase(updateOrderStatusAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Mark Order as Delivered
      .addCase(markOrderDeliveredAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(markOrderDeliveredAction.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload;
      })
      .addCase(markOrderDeliveredAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Cancel Order
      .addCase(cancelOrderAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(cancelOrderAction.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload;
      })
      .addCase(cancelOrderAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Order
      .addCase(deleteOrderAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOrderAction.fulfilled, (state) => {
        state.loading = false;
        state.order = null;
      })
      .addCase(deleteOrderAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default orderSlice.reducer;
