import API from "../../../utils/api";

// Create a new customer
export const createCustomer = async (formData) => {
  try {
    const response = await API.post("/customers", formData);
    return { data: response.data, status: response.status };
  } catch (error) {
    throw { data: error.response?.data, status: error.response?.status };
  }
};

// Get all customers
export const getCustomers = async () => {
  try {
    const response = await API.get("/customers");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get customer by ID
export const getCustomerById = async (customerId) => {
  try {
    const response = await API.get(`/customers/${customerId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get customers by membership tier
export const getCustomersByTier = async (tier) => {
  try {
    const response = await API.get(`/customers?membershipTier=${tier}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get active customers
export const getActiveCustomers = async () => {
  try {
    const response = await API.get(`/customers?status=Active`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Search customers by keyword
export const searchCustomers = async (query) => {
  try {
    const response = await API.get(`/customers?q=${query}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get VIP customers (high spenders)
export const getVIPCustomers = async (minSpent = 5000) => {
  try {
    const response = await API.get(`/customers?totalSpent_gte=${minSpent}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Sort customers by total spent
export const sortCustomersBySpent = async (order = "desc") => {
  try {
    const response = await API.get(
      `/customers?_sort=totalSpent&_order=${order}`
    );
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Update customer tier
export const updateCustomerTier = async (customerId, tier) => {
  try {
    const response = await API.patch(`/customers/${customerId}`, {
      membershipTier: tier,
    });
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Update customer status
export const updateCustomerStatus = async (customerId, status) => {
  try {
    const response = await API.patch(`/customers/${customerId}`, { status });
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Delete customer
export const deleteCustomer = async (customerId) => {
  try {
    const response = await API.delete(`/customers/${customerId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};
