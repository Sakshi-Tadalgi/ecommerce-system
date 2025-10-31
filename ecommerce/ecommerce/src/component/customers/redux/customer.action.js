import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createCustomer,
  getCustomers,
  getCustomerById,
  getCustomersByTier,
  getActiveCustomers,
  searchCustomers,
  getVIPCustomers,
  sortCustomersBySpent,
  updateCustomerTier,
  updateCustomerStatus,
  deleteCustomer,
} from "./customer.service";

// Create Customer
export const createCustomerAction = createAsyncThunk(
  "customer/createCustomer",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await createCustomer(formData);
      return { data: response.data, status: response.status };
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to create customer" }
      );
    }
  }
);

// Fetch All Customers
export const fetchCustomersAction = createAsyncThunk(
  "customer/fetchCustomers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getCustomers();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch customers" }
      );
    }
  }
);

// Fetch Customer by ID
export const fetchCustomerByIdAction = createAsyncThunk(
  "customer/fetchCustomerById",
  async (customerId, { rejectWithValue }) => {
    try {
      const response = await getCustomerById(customerId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch customer" }
      );
    }
  }
);

// Fetch Customers by Tier
export const fetchCustomersByTierAction = createAsyncThunk(
  "customer/fetchByTier",
  async (tier, { rejectWithValue }) => {
    try {
      const response = await getCustomersByTier(tier);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch customers by tier" }
      );
    }
  }
);

// Fetch Active Customers
export const fetchActiveCustomersAction = createAsyncThunk(
  "customer/fetchActiveCustomers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getActiveCustomers();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch active customers" }
      );
    }
  }
);

// Search Customers
export const searchCustomersAction = createAsyncThunk(
  "customer/searchCustomers",
  async (query, { rejectWithValue }) => {
    try {
      const response = await searchCustomers(query);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to search customers" }
      );
    }
  }
);

// Fetch VIP Customers
export const fetchVIPCustomersAction = createAsyncThunk(
  "customer/fetchVIPCustomers",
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

// Sort Customers by Total Spent
export const sortCustomersBySpentAction = createAsyncThunk(
  "customer/sortBySpent",
  async (order = "desc", { rejectWithValue }) => {
    try {
      const response = await sortCustomersBySpent(order);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to sort customers" }
      );
    }
  }
);

// Update Customer Tier
export const updateCustomerTierAction = createAsyncThunk(
  "customer/updateTier",
  async ({ customerId, tier }, { rejectWithValue }) => {
    try {
      const response = await updateCustomerTier(customerId, tier);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to update customer tier" }
      );
    }
  }
);

// Update Customer Status
export const updateCustomerStatusAction = createAsyncThunk(
  "customer/updateStatus",
  async ({ customerId, status }, { rejectWithValue }) => {
    try {
      const response = await updateCustomerStatus(customerId, status);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to update customer status" }
      );
    }
  }
);

// Delete Customer
export const deleteCustomerAction = createAsyncThunk(
  "customer/deleteCustomer",
  async (customerId, { rejectWithValue }) => {
    try {
      const response = await deleteCustomer(customerId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to delete customer" }
      );
    }
  }
);
