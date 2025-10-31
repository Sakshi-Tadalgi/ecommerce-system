import React from "react";
import { Box, Button } from "@mui/material";
import { NavLink } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/ShowChart";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CategoryIcon from "@mui/icons-material/Category";
import StarIcon from "@mui/icons-material/Star";

const Navigation = () => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: "12px",
        padding: "16px",
        background: "#f5f5f5ff",
      }}
    >
      <Button
        component={NavLink}
        to="/dashboard"
        variant="outlined"
        startIcon={<DashboardIcon />}
      >
        Dashboard
      </Button>
      <Button
        component={NavLink}
        to="/products"
        variant="outlined"
        startIcon={<InventoryIcon />}
      >
        Products
      </Button>
      <Button
        component={NavLink}
        to="/customers"
        variant="outlined"
        startIcon={<PeopleIcon />}
      >
        Customers
      </Button>
      <Button
        component={NavLink}
        to="/orders"
        variant="outlined"
        startIcon={<ShoppingBagIcon />}
      >
        Orders
      </Button>
      <Button
        component={NavLink}
        to="/categories"
        variant="outlined"
        startIcon={<CategoryIcon />}
      >
        Categories
      </Button>
      <Button
        component={NavLink}
        to="/reviews"
        variant="outlined"
        startIcon={<StarIcon />}
      >
        Reviews
      </Button>
    </Box>
  );
};

export default Navigation;
