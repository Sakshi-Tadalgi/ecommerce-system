import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  createReview,
  getReviews,
  getReviewById,
  getReviewsByProduct,
  getReviewsByCustomer,
  getFiveStarReviews,
  getApprovedReviews,
  getVerifiedReviews,
  sortReviewsByHelpful,
  approveReview,
  markReviewHelpful,
  deleteReview,
} from "./review.service";

// Create Review
export const createReviewAction = createAsyncThunk(
  "review/createReview",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await createReview(formData);
      return { data: response.data, status: response.status };
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to create review" }
      );
    }
  }
);

// Fetch All Reviews
export const fetchReviewsAction = createAsyncThunk(
  "review/fetchReviews",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getReviews();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch reviews" }
      );
    }
  }
);

// Fetch Review by ID
export const fetchReviewByIdAction = createAsyncThunk(
  "review/fetchReviewById",
  async (reviewId, { rejectWithValue }) => {
    try {
      const response = await getReviewById(reviewId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch review" }
      );
    }
  }
);

// Fetch Reviews by Product
export const fetchReviewsByProductAction = createAsyncThunk(
  "review/fetchByProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await getReviewsByProduct(productId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch reviews by product" }
      );
    }
  }
);

// Fetch Reviews by Customer
export const fetchReviewsByCustomerAction = createAsyncThunk(
  "review/fetchByCustomer",
  async (customerId, { rejectWithValue }) => {
    try {
      const response = await getReviewsByCustomer(customerId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch reviews by customer" }
      );
    }
  }
);

// Fetch 5-Star Reviews
export const fetchFiveStarReviewsAction = createAsyncThunk(
  "review/fetchFiveStar",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getFiveStarReviews();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch 5-star reviews" }
      );
    }
  }
);

// Fetch Approved Reviews
export const fetchApprovedReviewsAction = createAsyncThunk(
  "review/fetchApproved",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getApprovedReviews();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch approved reviews" }
      );
    }
  }
);

// Fetch Verified Reviews
export const fetchVerifiedReviewsAction = createAsyncThunk(
  "review/fetchVerified",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getVerifiedReviews();
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to fetch verified reviews" }
      );
    }
  }
);

// Sort Reviews by Helpful Count
export const sortReviewsByHelpfulAction = createAsyncThunk(
  "review/sortByHelpful",
  async (order = "desc", { rejectWithValue }) => {
    try {
      const response = await sortReviewsByHelpful(order);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to sort reviews" }
      );
    }
  }
);

// Approve Review
export const approveReviewAction = createAsyncThunk(
  "review/approveReview",
  async (reviewId, { rejectWithValue }) => {
    try {
      const response = await approveReview(reviewId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to approve review" }
      );
    }
  }
);

// Mark Review as Helpful
export const markReviewHelpfulAction = createAsyncThunk(
  "review/markHelpful",
  async ({ reviewId, helpfulCount }, { rejectWithValue }) => {
    try {
      const response = await markReviewHelpful(reviewId, helpfulCount);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to mark review as helpful" }
      );
    }
  }
);

// Delete Review
export const deleteReviewAction = createAsyncThunk(
  "review/deleteReview",
  async (reviewId, { rejectWithValue }) => {
    try {
      const response = await deleteReview(reviewId);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.data || { message: "Failed to delete review" }
      );
    }
  }
);
