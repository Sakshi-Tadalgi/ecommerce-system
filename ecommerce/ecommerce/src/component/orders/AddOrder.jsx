import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  Button,
  FormControl,
  InputLabel,
  Grid,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import API from "../../utils/api";

const AddOrder = ({ open, onClose, onSuccess }) => {
  const [order, setOrder] = useState({
    orderNumber: "",
    customerId: "",
    orderDate: new Date().toISOString().split("T")[0],
    status: "Pending",
    paymentMethod: "Credit Card",
    paymentStatus: "Unpaid",
    subtotal: 0,
    tax: 0,
    shipping: 0,
    discount: 0,
    total: 0,
    trackingNumber: "",
    shippingMethod: "Standard",
    estimatedDelivery: "",
    actualDelivery: "",
    notes: "",
    couponCode: "",
    shippingAddress: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "USA",
    },
    items: [],
  });

  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    if (open) {
      API.get("/customers")
        .then((res) => setCustomers(res.data))
        .catch((err) => console.error("Failed to load customers", err));
    }
  }, [open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrder((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setOrder((prev) => ({
      ...prev,
      shippingAddress: { ...prev.shippingAddress, [name]: value },
    }));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...order.items];
    updatedItems[index][field] = value;
    updatedItems[index].total =
      (updatedItems[index].quantity || 0) * (updatedItems[index].price || 0);
    setOrder((prev) => ({ ...prev, items: updatedItems }));
    recalculateTotals(updatedItems);
  };

  const addItem = () => {
    setOrder((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { productName: "", quantity: 1, price: 0, total: 0 },
      ],
    }));
  };

  const removeItem = (index) => {
    const updatedItems = order.items.filter((_, i) => i !== index);
    setOrder((prev) => ({ ...prev, items: updatedItems }));
    recalculateTotals(updatedItems);
  };

  const recalculateTotals = (items) => {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const total =
      subtotal +
      parseFloat(order.tax || 0) +
      parseFloat(order.shipping || 0) -
      parseFloat(order.discount || 0);
    setOrder((prev) => ({ ...prev, subtotal, total }));
  };

  const saveOrder = async () => {
    try {
      await API.post("/orders", order);
      onClose();
      if (typeof onSuccess === "function") await onSuccess();
    } catch (error) {
      console.error("Error saving order:", error);
      alert("Failed to save order");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Create Order</DialogTitle>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField
              label="Order Number"
              name="orderNumber"
              value={order.orderNumber}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={6}>
            <FormControl fullWidth required>
              <InputLabel>Customer</InputLabel>
              <Select
                name="customerId"
                value={order.customerId}
                onChange={handleChange}
              >
                {customers.map((cust) => (
                  <MenuItem key={cust.id} value={cust.id}>
                    {cust.firstName} {cust.lastName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Order Date"
              name="orderDate"
              type="date"
              value={order.orderDate}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                name="status"
                value={order.status}
                onChange={handleChange}
              >
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Processing">Processing</MenuItem>
                <MenuItem value="Shipped">Shipped</MenuItem>
                <MenuItem value="Delivered">Delivered</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={6}>
            <FormControl fullWidth>
              <InputLabel>Payment Method</InputLabel>
              <Select
                name="paymentMethod"
                value={order.paymentMethod}
                onChange={handleChange}
              >
                <MenuItem value="Credit Card">Credit Card</MenuItem>
                <MenuItem value="Debit Card">Debit Card</MenuItem>
                <MenuItem value="PayPal">PayPal</MenuItem>
                <MenuItem value="Cash">Cash</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6}>
            <FormControl fullWidth>
              <InputLabel>Payment Status</InputLabel>
              <Select
                name="paymentStatus"
                value={order.paymentStatus}
                onChange={handleChange}
              >
                <MenuItem value="Paid">Paid</MenuItem>
                <MenuItem value="Unpaid">Unpaid</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={3}>
            <TextField
              label="Tax"
              name="tax"
              type="number"
              value={order.tax}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              label="Shipping"
              name="shipping"
              type="number"
              value={order.shipping}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              label="Discount"
              name="discount"
              type="number"
              value={order.discount}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              label="Total"
              name="total"
              type="number"
              value={order.total}
              onChange={handleChange}
              fullWidth
              disabled
            />
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle1">Shipping Address</Typography>
          </Grid>
          {["street", "city", "state", "zipCode", "country"].map((field, i) => (
            <Grid item xs={field === "street" ? 12 : 4} key={field}>
              <TextField
                label={field.charAt(0).toUpperCase() + field.slice(1)}
                name={field}
                value={order.shippingAddress[field]}
                onChange={handleAddressChange}
                fullWidth
              />
            </Grid>
          ))}

          <Grid item xs={6}>
            <TextField
              label="Tracking Number"
              name="trackingNumber"
              value={order.trackingNumber}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Shipping Method"
              name="shippingMethod"
              value={order.shippingMethod}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Estimated Delivery"
              name="estimatedDelivery"
              type="date"
              value={order.estimatedDelivery}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Actual Delivery"
              name="actualDelivery"
              type="date"
              value={order.actualDelivery}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Coupon Code"
              name="couponCode"
              value={order.couponCode}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Notes"
              name="notes"
              value={order.notes}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ marginBottom: 1 }}>
              Items
            </Typography>
            {order.items.map((item, index) => (
              <Box
                key={index}
                sx={{ display: "flex", gap: 1, marginBottom: 1 }}
              >
                <TextField
                  label="Product Name"
                  value={item.productName}
                  onChange={(e) =>
                    handleItemChange(index, "productName", e.target.value)
                  }
                  sx={{ flex: 2 }}
                />
                <TextField
                  label="Qty"
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    handleItemChange(
                      index,
                      "quantity",
                      parseInt(e.target.value)
                    )
                  }
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="Price"
                  type="number"
                  value={item.price}
                  onChange={(e) =>
                    handleItemChange(index, "price", parseFloat(e.target.value))
                  }
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="Total"
                  type="number"
                  value={item.total}
                  disabled
                  sx={{ flex: 1 }}
                />
                <IconButton color="error" onClick={() => removeItem(index)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}
            <Button variant="outlined" size="small" onClick={addItem}>
              Add Item
            </Button>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Cancel
        </Button>
        <Button onClick={saveOrder} variant="contained" color="primary">
          Save Order
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddOrder;
