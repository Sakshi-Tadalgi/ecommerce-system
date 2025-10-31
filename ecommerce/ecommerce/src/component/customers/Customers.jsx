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
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import API from "../../utils/api";
import AddCustomer from "./AddCustomer"; // Adjust path if needed

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [tierFilter, setTierFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/customers");
      setCustomers(res.data);
    } catch (error) {
      console.error("Error loading customers:", error);
      alert("Failed to load customers.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditCustomer = (cust) => {
    setSelectedCustomer(cust);
    setOpenModal(true);
  };

  const handleDeleteCustomer = async (customerId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer?"
    );
    if (!confirmed) return;

    try {
      await API.delete(`/customers/${customerId}`);
      alert("Customer deleted successfully.");
      loadCustomers();
    } catch (error) {
      console.error("Error deleting customer:", error);
      alert("Failed to delete customer.");
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const filteredCustomers = customers.filter((cust) => {
    const matchesSearch = `${cust.firstName} ${cust.lastName}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesTier = tierFilter ? cust.membershipTier === tierFilter : true;
    const matchesStatus = statusFilter ? cust.status === statusFilter : true;
    return matchesSearch && matchesTier && matchesStatus;
  });

  return (
    <Box sx={{ padding: "16px", backgroundColor: "#fff" }}>
      {/* Controls */}
      <Box sx={{ display: "flex", gap: 2, marginBottom: 2 }}>
        <TextField
          variant="outlined"
          placeholder="Search customers..."
          size="small"
          sx={{ flex: 1 }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Tier</InputLabel>
          <Select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
          >
            <MenuItem value="">All Tiers</MenuItem>
            <MenuItem value="Platinum">Platinum</MenuItem>
            <MenuItem value="Gold">Gold</MenuItem>
            <MenuItem value="Silver">Silver</MenuItem>
            <MenuItem value="Bronze">Bronze</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </Select>
        </FormControl>

        <Button
          variant="contained"
          color="primary"
          startIcon={<PersonAddIcon />}
          sx={{ whiteSpace: "nowrap" }}
          onClick={() => setOpenModal(true)}
        >
          Add Customer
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
              <TableCell>Customer</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Tier</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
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
            ) : filteredCustomers.length > 0 ? (
              filteredCustomers.map((cust) => (
                <TableRow key={cust.id}>
                  <TableCell>{`${cust.firstName} ${cust.lastName}`}</TableCell>
                  <TableCell>{cust.email}</TableCell>
                  <TableCell>{cust.membershipTier}</TableCell>
                  <TableCell>{cust.status}</TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      onClick={() => handleEditCustomer(cust)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDeleteCustomer(cust.id)}
                      sx={{ marginLeft: 1 }}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No customers found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Box>

      {/* Add Customer Modal */}
      <AddCustomer
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={loadCustomers}
        customer={selectedCustomer} // ✅ Pass selected customer for edit mode
      />
    </Box>
  );
};

export default Customers;
