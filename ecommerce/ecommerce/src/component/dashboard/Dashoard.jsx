import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  CircularProgress,
} from "@mui/material";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import API from "../../utils/api"; // Adjust path if needed
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    revenue: 0,
    products: 0,
    customers: 0,
    pendingOrders: 0,
    salesTrend: [],
    topCategories: [],
  });

  const [loading, setLoading] = useState(true);

  const loadStats = async () => {
    try {
      setLoading(true);

      const [ordersRes, productsRes, customersRes] = await Promise.all([
        API.get("/orders"),
        API.get("/products"),
        API.get("/customers"),
      ]);

      const orders = ordersRes.data || [];
      const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
      const pendingOrders = orders.filter((o) => o.status === "Pending").length;

      const salesTrendMap = {};
      orders.forEach((o) => {
        const month = new Date(o.orderDate).toLocaleString("default", {
          month: "short",
        });
        salesTrendMap[month] = (salesTrendMap[month] || 0) + (o.total || 0);
      });

      const salesTrend = Object.keys(salesTrendMap).map((m) => ({
        month: m,
        amount: salesTrendMap[m],
      }));

      const topCategories = productsRes.data.slice(0, 5).map((p) => ({
        name: p.category || p.name,
        sales: Math.floor(Math.random() * 1000), // Placeholder
      }));

      setStats({
        revenue,
        products: productsRes.data.length,
        customers: customersRes.data.length,
        pendingOrders,
        salesTrend,
        topCategories,
      });
    } catch (error) {
      console.error("Error loading dashboard stats:", error);
      alert("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const {
    revenue,
    products,
    customers,
    pendingOrders,
    salesTrend,
    topCategories,
  } = stats;

  const salesData = {
    labels: salesTrend.map((item) => item.month || ""),
    datasets: [
      {
        label: "Revenue",
        data: salesTrend.map((item) => item.amount || 0),
        backgroundColor: "#1890ff",
      },
    ],
  };

  const categoryBarData = {
    labels: topCategories.map((cat) => cat.name || ""),
    datasets: [
      {
        label: "Sales",
        data: topCategories.map((cat) => cat.sales || 0),
        backgroundColor: "#fa8c16",
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: { title: { display: true, text: "Categories" } },
      y: { title: { display: true, text: "Sales" }, beginAtZero: true },
    },
  };

  return (
    <Box sx={{ padding: "24px", backgroundColor: "#fff", minHeight: "100vh" }}>
      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", marginBottom: "24px" }}
      >
        Analytics Dashboard
      </Typography>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", padding: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* Metric Cards */}
          <Grid
            container
            spacing={3}
            sx={{
              marginBottom: "24px",
              bgcolor: "#f1f7acff",
              padding: 2,
              borderRadius: 2,
            }}
          >
            {[
              {
                title: "Total Revenue",
                value: `$${revenue.toFixed(2)}`,
                icon: <AttachMoneyIcon />,
                bgColor: "#f4f6f7ff",
                color: "#1890ff",
              },
              {
                title: "Active Products",
                value: products,
                icon: <InventoryIcon />,
                bgColor: "#f6ffed",
                color: "#52c41a",
              },
              {
                title: "Total Customers",
                value: customers,
                icon: <PeopleIcon />,
                bgColor: "#fff7e6",
                color: "#fa8c16",
              },
              {
                title: "Pending Orders",
                value: pendingOrders,
                icon: <AccessTimeIcon />,
                bgColor: "#fff1f0",
                color: "#ff4d4f",
              },
            ].map((card, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    borderRadius: 2,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  }}
                >
                  <CardContent>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="subtitle2">{card.title}</Typography>
                      <Avatar sx={{ bgcolor: card.bgColor, color: card.color }}>
                        {card.icon}
                      </Avatar>
                    </Box>
                    <Typography
                      variant="h4"
                      sx={{ fontWeight: "bold", marginTop: "8px" }}
                    >
                      {card.value}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Sales Overview */}
          <Box
            sx={{
              background: "#fff",
              borderRadius: 2,
              padding: "16px",
              marginBottom: "24px",
            }}
          >
            <Typography variant="h6" sx={{ marginBottom: "16px" }}>
              Sales Overview
            </Typography>
            <Box sx={{ height: "300px" }}>
              {salesTrend.length > 0 ? (
                <Bar data={salesData} options={barOptions} />
              ) : (
                <Typography>No sales data available</Typography>
              )}
            </Box>
          </Box>

          {/* Top Categories */}
          <Box
            sx={{
              background: "#fff",
              borderRadius: 2,
              padding: "16px",
              marginBottom: "24px",
            }}
          >
            <Typography variant="h6" sx={{ marginBottom: "16px" }}>
              Top Categories
            </Typography>
            <Box sx={{ height: "300px" }}>
              {topCategories.length > 0 ? (
                <Bar data={categoryBarData} options={barOptions} />
              ) : (
                <Typography>No category data available</Typography>
              )}
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Dashboard;
