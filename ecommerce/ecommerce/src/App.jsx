import React from "react";
import { Routes, Route } from "react-router-dom";

import Dashboard from "./component/dashboard/Dashoard";
import Product from "./component/products/Product";
import Orders from "./component/orders/Orders";
import Customers from "./component/customers/Customers";
import Categories from "./component/categories/Categories";
import Review from "./component/review/Review";
import Navigation from "./component/layout/Navigation";
// Layout
import Header from "./component/layout/Header";

const App = () => {
  return (
    <>
      <Header />
      <Navigation />
      <main>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Product />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/reviews" element={<Review />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
