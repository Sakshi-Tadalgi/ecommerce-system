import { createSlice } from "@reduxjs/toolkit";
import {
  createCustomerAction,
  fetchCustomersAction,
  fetchCustomerByIdAction,
  fetchCustomersByTierAction,
  fetchActiveCustomersAction,
  searchCustomersAction,
  fetchVIPCustomersAction,
  sortCustomersBySpentAction,
  updateCustomerTierAction,
  updateCustomerStatusAction,
  deleteCustomerAction,
} from "./customer.action";

const initialState = {
  customers: [],
  customer: null,
  loading: false,
  error: null,
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create Customer
      .addCase(createCustomerAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCustomerAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customer = action.payload.data;
      })
      .addCase(createCustomerAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch All Customers
      .addCase(fetchCustomersAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action.payload;
      })
      .addCase(fetchCustomersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Customer by ID
      .addCase(fetchCustomerByIdAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomerByIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customer = action.payload;
      })
      .addCase(fetchCustomerByIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Customers by Tier
      .addCase(fetchCustomersByTierAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomersByTierAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action.payload;
      })
      .addCase(fetchCustomersByTierAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Active Customers
      .addCase(fetchActiveCustomersAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveCustomersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action.payload;
      })
      .addCase(fetchActiveCustomersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Search Customers
      .addCase(searchCustomersAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchCustomersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action.payload;
      })
      .addCase(searchCustomersAction.rejected, (state, action) => {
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
        state.customers = action.payload;
      })
      .addCase(fetchVIPCustomersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Sort Customers by Total Spent
      .addCase(sortCustomersBySpentAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sortCustomersBySpentAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action.payload;
      })
      .addCase(sortCustomersBySpentAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Customer Tier
      .addCase(updateCustomerTierAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCustomerTierAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customer = action.payload;
      })
      .addCase(updateCustomerTierAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Customer Status
      .addCase(updateCustomerStatusAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCustomerStatusAction.fulfilled, (state, action) => {
        state.loading = false;
        state.customer = action.payload;
      })
      .addCase(updateCustomerStatusAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Customer
      .addCase(deleteCustomerAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCustomerAction.fulfilled, (state) => {
        state.loading = false;
        state.customer = null;
      })
      .addCase(deleteCustomerAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default customerSlice.reducer;
