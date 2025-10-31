import { createSlice } from "@reduxjs/toolkit";
import {
  createCategoryAction,
  fetchCategoriesAction,
  fetchCategoryByIdAction,
  fetchFeaturedCategoriesAction,
  fetchActiveCategoriesAction,
  searchCategoriesAction,
  sortCategoriesByProductCountAction,
  updateCategoryAction,
  deleteCategoryAction,
} from "./categorie.action";

const initialState = {
  categories: [],
  category: null,
  loading: false,
  error: null,
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create Category
      .addCase(createCategoryAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategoryAction.fulfilled, (state, action) => {
        state.loading = false;
        state.category = action.payload.data;
      })
      .addCase(createCategoryAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch All Categories
      .addCase(fetchCategoriesAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoriesAction.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategoriesAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Category by ID
      .addCase(fetchCategoryByIdAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoryByIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.category = action.payload;
      })
      .addCase(fetchCategoryByIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Featured Categories
      .addCase(fetchFeaturedCategoriesAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeaturedCategoriesAction.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchFeaturedCategoriesAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Active Categories
      .addCase(fetchActiveCategoriesAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveCategoriesAction.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchActiveCategoriesAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Search Categories
      .addCase(searchCategoriesAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchCategoriesAction.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(searchCategoriesAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Sort Categories by Product Count
      .addCase(sortCategoriesByProductCountAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        sortCategoriesByProductCountAction.fulfilled,
        (state, action) => {
          state.loading = false;
          state.categories = action.payload;
        }
      )
      .addCase(sortCategoriesByProductCountAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Category
      .addCase(updateCategoryAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategoryAction.fulfilled, (state, action) => {
        state.loading = false;
        state.category = action.payload;
      })
      .addCase(updateCategoryAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Category
      .addCase(deleteCategoryAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCategoryAction.fulfilled, (state) => {
        state.loading = false;
        state.category = null;
      })
      .addCase(deleteCategoryAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default categorySlice.reducer;
