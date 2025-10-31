import { configureStore } from "@reduxjs/toolkit";

// Import slices
// if you're using profile too
import productReducer from "../component/products/redux/productSlice";
import orderReducer from "../component/orders/redux/orderSlice";
import customerReducer from "../component/customers/redux/customerSlice";
import categoryReducer from "../component/categories/redux/categorieSlice";
import reviewReducer from "../component/review/redux/reviewSlice";
import dashboardReducer from "../component/dashboard/redux/dashboardSlice";

const store = configureStore({
  reducer: {
    product: productReducer,
    order: orderReducer,
    customer: customerReducer,
    category: categoryReducer,
    review: reviewReducer,
    dashboard: dashboardReducer,
  },
});

export default store;
