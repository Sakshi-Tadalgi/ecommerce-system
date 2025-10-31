import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createCategory,
  getCategories,
  getCategoryById,
  getFeaturedCategories,
  getActiveCategories,
  searchCategories,
  sortCategoriesByProductCount,
  updateCategory,
  deleteCategory,
} from "./categorie.service";

// Create Category
export const createCategoryAction = createAsyncThunk(
  "category/createCategory",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await createCategory(formData);
      return { data: response.data, status: response.status };
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to create category" }
      );
    }
  }
);

// Fetch All Categories
export const fetchCategoriesAction = createAsyncThunk(
  "category/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getCategories();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch categories" }
      );
    }
  }
);

// Fetch Category by ID
export const fetchCategoryByIdAction = createAsyncThunk(
  "category/fetchCategoryById",
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await getCategoryById(categoryId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch category" }
      );
    }
  }
);

// Fetch Featured Categories
export const fetchFeaturedCategoriesAction = createAsyncThunk(
  "category/fetchFeaturedCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getFeaturedCategories();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch featured categories" }
      );
    }
  }
);

// Fetch Active Categories
export const fetchActiveCategoriesAction = createAsyncThunk(
  "category/fetchActiveCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getActiveCategories();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch active categories" }
      );
    }
  }
);

// Search Categories
export const searchCategoriesAction = createAsyncThunk(
  "category/searchCategories",
  async (query, { rejectWithValue }) => {
    try {
      const response = await searchCategories(query);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to search categories" }
      );
    }
  }
);

// Sort Categories by Product Count
export const sortCategoriesByProductCountAction = createAsyncThunk(
  "category/sortByProductCount",
  async (order = "desc", { rejectWithValue }) => {
    try {
      const response = await sortCategoriesByProductCount(order);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to sort categories" }
      );
    }
  }
);

// Update Category
export const updateCategoryAction = createAsyncThunk(
  "category/updateCategory",
  async ({ categoryId, updates }, { rejectWithValue }) => {
    try {
      const response = await updateCategory(categoryId, updates);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to update category" }
      );
    }
  }
);

// Delete Category
export const deleteCategoryAction = createAsyncThunk(
  "category/deleteCategory",
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await deleteCategory(categoryId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to delete category" }
      );
    }
  }
);
