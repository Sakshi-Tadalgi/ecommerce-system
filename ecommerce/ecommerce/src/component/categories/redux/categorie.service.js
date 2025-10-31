import API from "../../../utils/api";

// Create a new category
export const createCategory = async (formData) => {
  try {
    const response = await API.post("/categories", formData);
    return { data: response.data, status: response.status };
  } catch (error) {
    throw { data: error.response?.data, status: error.response?.status };
  }
};

// Get all categories
export const getCategories = async () => {
  try {
    const response = await API.get("/categories");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get category by ID
export const getCategoryById = async (categoryId) => {
  try {
    const response = await API.get(`/categories/${categoryId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get featured categories
export const getFeaturedCategories = async () => {
  try {
    const response = await API.get("/categories?featured=true");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get active categories
export const getActiveCategories = async () => {
  try {
    const response = await API.get("/categories?status=Active");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Search categories by keyword
export const searchCategories = async (query) => {
  try {
    const response = await API.get(`/categories?q=${query}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Sort categories by product count
export const sortCategoriesByProductCount = async (order = "desc") => {
  try {
    const response = await API.get(
      `/categories?_sort=productCount&_order=${order}`
    );
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Update category (partial)
export const updateCategory = async (categoryId, updates) => {
  try {
    const response = await API.patch(`/categories/${categoryId}`, updates);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Delete category
export const deleteCategory = async (categoryId) => {
  try {
    const response = await API.delete(`/categories/${categoryId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};
