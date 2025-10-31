import { createSlice } from "@reduxjs/toolkit";
import {
  createProductAction,
  fetchProductsAction,
  fetchProductByIdAction,
  updateProductAction,
  patchProductAction,
  deleteProductAction,
  fetchProductsByCategoryAction,
  searchProductsAction,
  fetchActiveProductsAction,
  sortProductsByPriceAction,
  fetchLowStockProductsAction,
} from "./product.action";

const initialState = {
  products: [],
  product: null,
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create Product
      .addCase(createProductAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProductAction.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload.data;
      })
      .addCase(createProductAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch All Products
      .addCase(fetchProductsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProductsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Product by ID
      .addCase(fetchProductByIdAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductByIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(fetchProductByIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Product
      .addCase(updateProductAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProductAction.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(updateProductAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Patch Product
      .addCase(patchProductAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(patchProductAction.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(patchProductAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Product
      .addCase(deleteProductAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProductAction.fulfilled, (state) => {
        state.loading = false;
        state.product = null;
      })
      .addCase(deleteProductAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Products by Category
      .addCase(fetchProductsByCategoryAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsByCategoryAction.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProductsByCategoryAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Search Products
      .addCase(searchProductsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchProductsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(searchProductsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Active Products
      .addCase(fetchActiveProductsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveProductsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchActiveProductsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Sort Products by Price
      .addCase(sortProductsByPriceAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sortProductsByPriceAction.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(sortProductsByPriceAction.rejected, (state, action) => {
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
        state.products = action.payload;
      })
      .addCase(fetchLowStockProductsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
``;
