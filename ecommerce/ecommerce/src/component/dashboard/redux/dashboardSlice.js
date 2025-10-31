import { createSlice } from "@reduxjs/toolkit";
import {
  fetchDashboardMetricsAction,
  fetchRecentOrdersAction,
  fetchLowStockProductsAction,
  fetchVIPCustomersAction,
  fetchFeaturedProductsAction,
} from "./dashboard.action";

const initialState = {
  metrics: {
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalRevenue: 0,
  },
  recentOrders: [],
  lowStockProducts: [],
  vipCustomers: [],
  featuredProducts: [],
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Dashboard Metrics
      .addCase(fetchDashboardMetricsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardMetricsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.metrics = action.payload;
      })
      .addCase(fetchDashboardMetricsAction.rejected, (state, action) => {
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
        state.recentOrders = action.payload;
      })
      .addCase(fetchRecentOrdersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Low Stock Products
      .addCase(fetchLowStockProductsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLowStockProductsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.lowStockProducts = action.payload;
      })
      .addCase(fetchLowStockProductsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch VIP Customers
      .addCase(fetchVIPCustomersAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVIPCustomersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.vipCustomers = action.payload;
      })
      .addCase(fetchVIPCustomersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Featured Products
      .addCase(fetchFeaturedProductsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeaturedProductsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.featuredProducts = action.payload;
      })
      .addCase(fetchFeaturedProductsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default dashboardSlice.reducer;
