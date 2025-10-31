import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import API from "../../utils/api";
import AddOrder from "./AddOrder";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);

  const [selectedOrder, setSelectedOrder] = useState({
    id: null,
    orderNumber: "",
    customerId: "",
    orderDate: "",
    status: "Pending",
    total: "",
    items: [],
  });

  // ✅ Fetch orders from API
  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/orders?page=${page}&limit=10`);
      setOrders(res.data);
    } catch (error) {
      console.error("Error loading orders:", error);
      alert("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [page]);

  // ✅ Open modal for Add/Edit
  const handleOpenModal = (order = null) => {
    if (order) {
      setSelectedOrder(order); // Edit mode
    } else {
      setSelectedOrder({
        id: null,
        orderNumber: "",
        customerId: "",
        orderDate: "",
        status: "Pending",
        total: "",
        items: [],
      });
    }
    setOpenModal(true);
  };

  const handleCloseModal = () => setOpenModal(false);

  const handleChange = (field, value) => {
    setSelectedOrder((prev) => ({ ...prev, [field]: value }));
  };

  // ✅ Handle item changes
  const handleItemChange = (index, field, value) => {
    const updatedItems = [...selectedOrder.items];
    updatedItems[index][field] = value;
    setSelectedOrder((prev) => ({ ...prev, items: updatedItems }));
  };

  const addItem = () => {
    setSelectedOrder((prev) => ({
      ...prev,
      items: [...prev.items, { productName: "", quantity: 1, price: 0 }],
    }));
  };

  const removeItem = (index) => {
    const updatedItems = selectedOrder.items.filter((_, i) => i !== index);
    setSelectedOrder((prev) => ({ ...prev, items: updatedItems }));
  };

  // ✅ Save or Update order
  const handleSaveOrder = async () => {
    if (!selectedOrder.orderNumber || !selectedOrder.customerId) {
      alert("Please fill in all required fields.");
      return;
    }

    setSaving(true);
    try {
      if (selectedOrder.id) {
        await API.put(`/orders/${selectedOrder.id}`, selectedOrder);
        alert("Order updated successfully!");
      } else {
        await API.post("/orders", selectedOrder);
        alert("Order created successfully!");
      }
      setOpenModal(false);
      await loadOrders();
    } catch (error) {
      console.error("Error saving order:", error);
      alert("Failed to save order.");
    } finally {
      setSaving(false);
    }
  };

  // ✅ Delete order
  const handleDeleteOrder = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await API.delete(`/orders/${id}`);
      alert("Order deleted successfully!");
      await loadOrders();
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Failed to delete order.");
    }
  };

  // ✅ Filter and sort orders safely
  const filteredOrders = orders
    .filter((order) => {
      const customerName = `${
        order.customer?.firstName || order.customerId || ""
      } ${order.customer?.lastName || ""}`;
      const matchesSearch = customerName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter ? order.status === statusFilter : true;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortField === "date") {
        return sortOrder === "asc"
          ? new Date(a.orderDate) - new Date(b.orderDate)
          : new Date(b.orderDate) - new Date(a.orderDate);
      }
      if (sortField === "total") {
        return sortOrder === "asc" ? a.total - b.total : b.total - a.total;
      }
      return 0;
    });

  return (
    <Box sx={{ padding: "16px", backgroundColor: "#fff" }}>
      {/* Controls */}
      <Box sx={{ display: "flex", gap: 2, marginBottom: 2 }}>
        <TextField
          variant="outlined"
          placeholder="Search orders..."
          size="small"
          sx={{ flex: 1 }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Processing">Processing</MenuItem>
            <MenuItem value="Shipped">Shipped</MenuItem>
            <MenuItem value="Delivered">Delivered</MenuItem>
            <MenuItem value="Cancelled">Cancelled</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
          >
            <MenuItem value="date">Date</MenuItem>
            <MenuItem value="total">Total</MenuItem>
          </Select>
        </FormControl>

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{ whiteSpace: "nowrap" }}
          onClick={() => handleOpenModal()}
        >
          Create Order
        </Button>
      </Box>

      {/* Table */}
      <Box
        sx={{
          border: "1px solid #ddd",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order Number</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      padding: 2,
                    }}
                  >
                    <CircularProgress size={24} />
                    <Typography sx={{ marginLeft: 1 }}>Loading...</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.orderNumber}</TableCell>
                  <TableCell>{`${
                    order.customer?.firstName || order.customerId || ""
                  } ${order.customer?.lastName || ""}`}</TableCell>
                  <TableCell>{order.orderDate}</TableCell>
                  <TableCell>
                    {Array.isArray(order.items)
                      ? order.items
                          .map(
                            (item) => `${item.productName} (x${item.quantity})`
                          )
                          .join(", ")
                      : ""}
                  </TableCell>
                  <TableCell>{order.total}</TableCell>
                  <TableCell>{order.status}</TableCell>
                  <TableCell>
                    <Button size="small" onClick={() => handleOpenModal(order)}>
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDeleteOrder(order.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No orders found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Box>

      {/* Pagination */}
      <Box
        sx={{ display: "flex", justifyContent: "center", marginTop: 2, gap: 1 }}
      >
        <Button
          variant="outlined"
          size="small"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </Button>
        <Button variant="contained" size="small">
          {page}
        </Button>
        <Button
          variant="outlined"
          size="small"
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </Box>

      <Button
        variant="contained"
        color="primary"
        onClick={() => setOpenModal(true)}
      >
        Add Order
      </Button>

      <AddOrder
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={loadOrders} // ✅ Refresh order list after save
      />
    </Box>
  );
};

export default Orders;
