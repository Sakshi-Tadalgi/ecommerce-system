import API from "../../../utils/api";

// Create a new product
export const createProduct = async (formData) => {
  try {
    const response = await API.post("/products", formData);
    return { data: response.data, status: response.status };
  } catch (error) {
    throw { data: error.response?.data, status: error.response?.status };
  }
};
// Get all products
export const getProducts = async () => {
  try {
    const response = await API.get("/products");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get product by ID
export const getProductById = async (productId) => {
  try {
    const response = await API.get(`/products/${productId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get products by category
export const getProductsByCategory = async (categoryId) => {
  try {
    const response = await API.get(`/products?categoryId=${categoryId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Search products by keyword
export const searchProducts = async (query) => {
  try {
    const response = await API.get(`/products?q=${query}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Filter active products
export const getActiveProducts = async () => {
  try {
    const response = await API.get(`/products?status=Active`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Sort products by price
export const sortProductsByPrice = async (order = "asc") => {
  try {
    const response = await API.get(`/products?_sort=price&_order=${order}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get low stock products
export const getLowStockProducts = async (threshold = 50) => {
  try {
    const response = await API.get(`/products?stock_lte=${threshold}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Update product (full replace)
export const updateProduct = async (productId, formData) => {
  try {
    const response = await API.put(`/products/${productId}`, formData);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Update product (partial)
export const patchProduct = async (productId, updates) => {
  try {
    const response = await API.patch(`/products/${productId}`, updates);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Delete product
export const deleteProduct = async (productId) => {
  try {
    const response = await API.delete(`/products/${productId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};
