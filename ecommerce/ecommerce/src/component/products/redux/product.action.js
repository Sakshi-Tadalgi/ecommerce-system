import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  patchProduct,
  deleteProduct,
  getProductsByCategory,
  searchProducts,
  getActiveProducts,
  sortProductsByPrice,
  getLowStockProducts,
} from "./product.service";

// Create Product
export const createProductAction = createAsyncThunk(
  "product/createProduct",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await createProduct(formData);
      return { data: response.data, status: response.status };
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to create product" }
      );
    }
  }
);

// Fetch All Products
export const fetchProductsAction = createAsyncThunk(
  "product/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getProducts();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch products" }
      );
    }
  }
);

// Fetch Product by ID
export const fetchProductByIdAction = createAsyncThunk(
  "product/fetchProductById",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await getProductById(productId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch product" }
      );
    }
  }
);

// Update Product (Full)
export const updateProductAction = createAsyncThunk(
  "product/updateProduct",
  async ({ productId, formData }, { rejectWithValue }) => {
    try {
      const response = await updateProduct(productId, formData);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to update product" }
      );
    }
  }
);

// Patch Product (Partial)
export const patchProductAction = createAsyncThunk(
  "product/patchProduct",
  async ({ productId, updates }, { rejectWithValue }) => {
    try {
      const response = await patchProduct(productId, updates);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to patch product" }
      );
    }
  }
);

// Delete Product
export const deleteProductAction = createAsyncThunk(
  "product/deleteProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await deleteProduct(productId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to delete product" }
      );
    }
  }
);

// Fetch Products by Category
export const fetchProductsByCategoryAction = createAsyncThunk(
  "product/fetchByCategory",
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await getProductsByCategory(categoryId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch products by category" }
      );
    }
  }
);

// Search Products
export const searchProductsAction = createAsyncThunk(
  "product/searchProducts",
  async (query, { rejectWithValue }) => {
    try {
      const response = await searchProducts(query);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to search products" }
      );
    }
  }
);

// Fetch Active Products
export const fetchActiveProductsAction = createAsyncThunk(
  "product/fetchActiveProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getActiveProducts();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch active products" }
      );
    }
  }
);

// Sort Products by Price
export const sortProductsByPriceAction = createAsyncThunk(
  "product/sortByPrice",
  async (order = "asc", { rejectWithValue }) => {
    try {
      const response = await sortProductsByPrice(order);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to sort products" }
      );
    }
  }
);

// Fetch Low Stock Products
export const fetchLowStockProductsAction = createAsyncThunk(
  "product/fetchLowStock",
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
