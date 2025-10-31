import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import API from "../../utils/api";

const Header = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCustomers: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  const fetchStats = async () => {
    try {
      const [productsRes, customersRes, ordersRes] = await Promise.all([
        API.get("/products"),
        API.get("/customers"),
        API.get("/orders"),
      ]);

      const totalProducts = productsRes.data.length;
      const totalCustomers = customersRes.data.length;
      const totalOrders = ordersRes.data.length;
      const totalRevenue = ordersRes.data.reduce(
        (sum, order) => sum + (order.total || 0),
        0
      );

      setStats({ totalProducts, totalCustomers, totalOrders, totalRevenue });
    } catch (error) {
      console.error("Failed to fetch dashboard stats:", error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const { totalProducts, totalCustomers, totalOrders, totalRevenue } = stats;

  return (
    <Box className="header" sx={{ padding: "16px", background: "#f5f5f5" }}>
      <Box>
        <Typography variant="h4" sx={{ display: "flex", alignItems: "center" }}>
          <i
            className="fas fa-shopping-cart"
            style={{ marginRight: "8px" }}
          ></i>
          E-Commerce Management System
        </Typography>
      </Box>

      <Box
        className="header-stats"
        sx={{ display: "flex", gap: "24px", marginTop: "16px" }}
      >
        <Box className="stat-card">
          <Typography className="stat-label">Total Products</Typography>
          <Typography className="stat-value">{totalProducts}</Typography>
        </Box>
        <Box className="stat-card">
          <Typography className="stat-label">Total Customers</Typography>
          <Typography className="stat-value">{totalCustomers}</Typography>
        </Box>
        <Box className="stat-card">
          <Typography className="stat-label">Total Orders</Typography>
          <Typography className="stat-value">{totalOrders}</Typography>
        </Box>
        <Box className="stat-card">
          <Typography className="stat-label">Revenue</Typography>
          <Typography className="stat-value">
            ${totalRevenue.toFixed(2)}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
