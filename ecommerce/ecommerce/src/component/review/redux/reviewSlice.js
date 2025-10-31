import { createSlice } from "@reduxjs/toolkit";
import {
  createReviewAction,
  fetchReviewsAction,
  fetchReviewByIdAction,
  fetchReviewsByProductAction,
  fetchReviewsByCustomerAction,
  fetchFiveStarReviewsAction,
  fetchApprovedReviewsAction,
  fetchVerifiedReviewsAction,
  sortReviewsByHelpfulAction,
  approveReviewAction,
  markReviewHelpfulAction,
  deleteReviewAction,
} from "./review.action";

const initialState = {
  reviews: [],
  review: null,
  loading: false,
  error: null,
};

const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create Review
      .addCase(createReviewAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createReviewAction.fulfilled, (state, action) => {
        state.loading = false;
        state.review = action.payload.data;
      })
      .addCase(createReviewAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch All Reviews
      .addCase(fetchReviewsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReviewsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchReviewsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Review by ID
      .addCase(fetchReviewByIdAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReviewByIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.review = action.payload;
      })
      .addCase(fetchReviewByIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Reviews by Product
      .addCase(fetchReviewsByProductAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReviewsByProductAction.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchReviewsByProductAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Reviews by Customer
      .addCase(fetchReviewsByCustomerAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReviewsByCustomerAction.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchReviewsByCustomerAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch 5-Star Reviews
      .addCase(fetchFiveStarReviewsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFiveStarReviewsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchFiveStarReviewsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Approved Reviews
      .addCase(fetchApprovedReviewsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApprovedReviewsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchApprovedReviewsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Verified Reviews
      .addCase(fetchVerifiedReviewsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVerifiedReviewsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchVerifiedReviewsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Sort Reviews by Helpful Count
      .addCase(sortReviewsByHelpfulAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sortReviewsByHelpfulAction.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(sortReviewsByHelpfulAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Approve Review
      .addCase(approveReviewAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(approveReviewAction.fulfilled, (state, action) => {
        state.loading = false;
        state.review = action.payload;
      })
      .addCase(approveReviewAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Mark Review as Helpful
      .addCase(markReviewHelpfulAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(markReviewHelpfulAction.fulfilled, (state, action) => {
        state.loading = false;
        state.review = action.payload;
      })
      .addCase(markReviewHelpfulAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Review
      .addCase(deleteReviewAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteReviewAction.fulfilled, (state) => {
        state.loading = false;
        state.review = null;
      })
      .addCase(deleteReviewAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default reviewSlice.reducer;
