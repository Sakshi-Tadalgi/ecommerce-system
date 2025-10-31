import {
  Box,
  Button,
  TextField,
  Select,
  MenuItem,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import React, { useEffect, useState } from "react";
import API from "../../utils/api"; // Use your Axios instance

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  // ✅ Load Products
  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Error loading products:", error);
      alert("Failed to load products. Check API endpoint.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // ✅ Edit Product
  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setOpenModal(true);
  };

  // ✅ Delete Product
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await API.delete(`/products/${id}`);
      await loadProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product");
    }
  };

  // ✅ Save Product (Add or Edit)
  const handleSaveProduct = async () => {
    const productData = {
      ...selectedProduct,
      price: parseFloat(selectedProduct.price),
      costPrice: parseFloat(selectedProduct.costPrice),
      stock: parseInt(selectedProduct.stock),
      categoryId: parseInt(selectedProduct.categoryId),
    };

    try {
      if (selectedProduct.id) {
        await API.patch(`/products/${selectedProduct.id}`, productData);
      } else {
        await API.post("/products", {
          ...productData,
          rating: 0,
          reviewCount: 0,
          tags: [],
          images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
          ],
          featured: false,
          createdAt: new Date().toISOString().split("T")[0],
        });
      }
      setOpenModal(false);
      await loadProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product");
    }
  };

  // ✅ Filtered Products
  const filteredProducts = products.filter((p) => {
    return (
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter ? p.categoryId === parseInt(categoryFilter) : true) &&
      (statusFilter ? p.status === statusFilter : true)
    );
  });

  return (
    <Box>
      {/* Controls */}
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Box display="flex" gap={2}>
          <TextField
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
          />
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            displayEmpty
            size="small"
          >
            <MenuItem value="">All Categories</MenuItem>
            <MenuItem value="1">Electronics</MenuItem>
            <MenuItem value="2">Fashion</MenuItem>
          </Select>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            displayEmpty
            size="small"
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </Select>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => {
            setSelectedProduct({
              name: "",
              sku: "",
              price: "",
              costPrice: "",
              stock: "",
              categoryId: "",
              brand: "",
              status: "Active",
              description: "",
            });
            setOpenModal(true);
          }}
        >
          Add Product
        </Button>
      </Box>

      {/* Table */}
      <Box>
        {loading ? (
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Rating</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>${product.price}</TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>{product.rating}</TableCell>
                    <TableCell>{product.categoryId}</TableCell>
                    <TableCell>{product.status}</TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        onClick={() => handleEditProduct(product)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No products found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </Box>

      {/* Modal for Add/Edit */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} fullWidth>
        <DialogTitle>
          {selectedProduct?.id ? "Edit Product" : "Add Product"}
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Name"
            fullWidth
            margin="dense"
            value={selectedProduct?.name || ""}
            onChange={(e) =>
              setSelectedProduct({ ...selectedProduct, name: e.target.value })
            }
          />
          <TextField
            label="SKU"
            fullWidth
            margin="dense"
            value={selectedProduct?.sku || ""}
            onChange={(e) =>
              setSelectedProduct({ ...selectedProduct, sku: e.target.value })
            }
          />
          <TextField
            label="Price"
            type="number"
            fullWidth
            margin="dense"
            value={selectedProduct?.price || ""}
            onChange={(e) =>
              setSelectedProduct({ ...selectedProduct, price: e.target.value })
            }
          />
          <TextField
            label="Cost Price"
            type="number"
            fullWidth
            margin="dense"
            value={selectedProduct?.costPrice || ""}
            onChange={(e) =>
              setSelectedProduct({
                ...selectedProduct,
                costPrice: e.target.value,
              })
            }
          />
          <TextField
            label="Stock"
            type="number"
            fullWidth
            margin="dense"
            value={selectedProduct?.stock || ""}
            onChange={(e) =>
              setSelectedProduct({ ...selectedProduct, stock: e.target.value })
            }
          />
          <TextField
            label="Brand"
            fullWidth
            margin="dense"
            value={selectedProduct?.brand || ""}
            onChange={(e) =>
              setSelectedProduct({ ...selectedProduct, brand: e.target.value })
            }
          />
          <TextField
            label="Description"
            fullWidth
            margin="dense"
            multiline
            rows={3}
            value={selectedProduct?.description || ""}
            onChange={(e) =>
              setSelectedProduct({
                ...selectedProduct,
                description: e.target.value,
              })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenModal(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSaveProduct}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Box
        sx={{ display: "flex", justifyContent: "center", marginTop: 2, gap: 1 }}
      >
        <Button variant="outlined" size="small">
          Prev
        </Button>
        <Button variant="contained" size="small">
          1
        </Button>
        <Button variant="outlined" size="small">
          Next
        </Button>
      </Box>
    </Box>
  );
};

export default Product;
