import API from "../../../utils/api";

// Create a new review
export const createReview = async (formData) => {
  try {
    const response = await API.post("/reviews", formData);
    return { data: response.data, status: response.status };
  } catch (error) {
    throw { data: error.response?.data, status: error.response?.status };
  }
};

// Get all reviews
export const getReviews = async () => {
  try {
    const response = await API.get("/reviews");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get review by ID
export const getReviewById = async (reviewId) => {
  try {
    const response = await API.get(`/reviews/${reviewId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get reviews for a specific product
export const getReviewsByProduct = async (productId) => {
  try {
    const response = await API.get(`/reviews?productId=${productId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get reviews by customer
export const getReviewsByCustomer = async (customerId) => {
  try {
    const response = await API.get(`/reviews?customerId=${customerId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get 5-star reviews
export const getFiveStarReviews = async () => {
  try {
    const response = await API.get("/reviews?rating=5");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get approved reviews
export const getApprovedReviews = async () => {
  try {
    const response = await API.get("/reviews?status=Approved");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Get verified reviews
export const getVerifiedReviews = async () => {
  try {
    const response = await API.get("/reviews?verified=true");
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Sort reviews by helpful count
export const sortReviewsByHelpful = async (order = "desc") => {
  try {
    const response = await API.get(`/reviews?_sort=helpful&_order=${order}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Approve a review
export const approveReview = async (reviewId) => {
  try {
    const response = await API.patch(`/reviews/${reviewId}`, {
      status: "Approved",
    });
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Mark review as helpful
export const markReviewHelpful = async (reviewId, helpfulCount) => {
  try {
    const response = await API.patch(`/reviews/${reviewId}`, {
      helpful: helpfulCount,
    });
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};

// Delete review
export const deleteReview = async (reviewId) => {
  try {
    const response = await API.delete(`/reviews/${reviewId}`);
    return { data: response.data };
  } catch (error) {
    throw error;
  }
};
