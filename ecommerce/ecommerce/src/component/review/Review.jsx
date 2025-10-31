import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  CircularProgress,
  Button,
  Avatar,
} from "@mui/material";
import API from "../../utils/api";

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const [products, setProducts] = useState({});
  const [customers, setCustomers] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  // ✅ Fetch reviews
  const loadReviews = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/reviews?page=${page}&limit=10`);
      setReviews(res.data);
    } catch (error) {
      console.error("Error loading reviews:", error);
      alert("Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch products and customers for names
  const loadProductsAndCustomers = async () => {
    try {
      const [prodRes, custRes] = await Promise.all([
        API.get("/products"),
        API.get("/customers"),
      ]);
      const prodMap = {};
      prodRes.data.forEach((p) => (prodMap[p.id] = p.name));
      const custMap = {};
      custRes.data.forEach(
        (c) => (custMap[c.id] = `${c.firstName} ${c.lastName}`)
      );
      setProducts(prodMap);
      setCustomers(custMap);
    } catch (error) {
      console.error("Error loading products/customers:", error);
    }
  };

  useEffect(() => {
    loadReviews();
    loadProductsAndCustomers();
  }, [page]);

  // ✅ Approve/Reject review
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await API.put(`/reviews/${id}`, { status: newStatus });
      alert(`Review ${newStatus}`);
      await loadReviews();
    } catch (error) {
      console.error("Error updating review:", error);
      alert("Failed to update review status.");
    }
  };

  // ✅ Filter reviews
  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating = ratingFilter
      ? review.rating === Number(ratingFilter)
      : true;
    const matchesStatus = statusFilter ? review.status === statusFilter : true;
    return matchesSearch && matchesRating && matchesStatus;
  });

  return (
    <Box sx={{ padding: "16px", backgroundColor: "#fff" }}>
      {/* Controls */}
      <Box sx={{ display: "flex", gap: 2, marginBottom: 2 }}>
        <TextField
          variant="outlined"
          placeholder="Search reviews..."
          size="small"
          sx={{ flex: 1 }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Rating</InputLabel>
          <Select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
          >
            <MenuItem value="">All Ratings</MenuItem>
            {[5, 4, 3, 2, 1].map((r) => (
              <MenuItem key={r} value={r}>
                {r} Stars
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="Approved">Approved</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Rejected">Rejected</MenuItem>
          </Select>
        </FormControl>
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
              <TableCell>Product</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Review</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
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
            ) : filteredReviews.length > 0 ? (
              filteredReviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell>
                    {products[review.productId] || review.productId}
                  </TableCell>
                  <TableCell>
                    {customers[review.customerId] || review.customerId}
                  </TableCell>
                  <TableCell>{review.rating} ⭐</TableCell>
                  <TableCell>
                    <Typography variant="subtitle2">{review.title}</Typography>
                    <Typography variant="body2">{review.comment}</Typography>
                  </TableCell>
                  <TableCell>{review.reviewDate}</TableCell>
                  <TableCell>{review.status}</TableCell>
                  <TableCell>
                    {review.images && review.images.length > 0 ? (
                      <Avatar
                        src={review.images[0]}
                        alt="Review Image"
                        sx={{ width: 40, height: 40 }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </TableCell>
                  <TableCell>
                    {review.status === "Pending" && (
                      <>
                        <Button
                          size="small"
                          color="success"
                          onClick={() =>
                            handleUpdateStatus(review.id, "Approved")
                          }
                        >
                          Approve
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          onClick={() =>
                            handleUpdateStatus(review.id, "Rejected")
                          }
                        >
                          Reject
                        </Button>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No reviews found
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
    </Box>
  );
};

export default Review;
