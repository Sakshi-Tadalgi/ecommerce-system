import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  Button,
  Grid,
  FormControl,
  InputLabel,
} from "@mui/material";

const ProductModal = ({ open, onClose, API_BASE, loadAllData, editData }) => {
  const [product, setProduct] = useState(
    editData || {
      name: "",
      sku: "",
      price: "",
      costPrice: "",
      stock: "",
      categoryId: "",
      brand: "",
      status: "Active",
      description: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const saveProduct = async () => {
    const productData = {
      ...product,
      price: parseFloat(product.price),
      costPrice: parseFloat(product.costPrice),
      stock: parseInt(product.stock),
      categoryId: parseInt(product.categoryId),
    };

    try {
      if (product.id) {
        await fetch(`${API_BASE}/products/${product.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productData),
        });
      } else {
        await fetch(`${API_BASE}/products`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...productData,
            rating: 0,
            reviewCount: 0,
            tags: [],
            images: [
              "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
            ],
            featured: false,
            createdAt: new Date().toISOString().split("T")[0],
          }),
        });
      }

      onClose();
      await loadAllData();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{product.id ? "Edit Product" : "Add Product"}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField
              label="Product Name"
              name="name"
              value={product.name}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="SKU"
              name="sku"
              value={product.sku}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Price"
              name="price"
              type="number"
              value={product.price}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Cost Price"
              name="costPrice"
              type="number"
              value={product.costPrice}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Stock"
              name="stock"
              type="number"
              value={product.stock}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                name="status"
                value={product.status}
                onChange={handleChange}
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Brand"
              name="brand"
              value={product.brand}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Category ID"
              name="categoryId"
              type="number"
              value={product.categoryId}
              onChange={handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Description"
              name="description"
              value={product.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Cancel
        </Button>
        <Button onClick={saveProduct} variant="contained" color="primary">
          Save Product
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductModal;
