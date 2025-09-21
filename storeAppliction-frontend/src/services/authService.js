import BaseService from "./BaseService";

//Login API Call
export const loginService = async (email, password) => {
  try {
    const response = await BaseService.post("/api/auth/login", { email, password });
    return response.data; // Return the user data and token
  }
  catch (error) {
    throw error.response?.data?.message || "Login failed";
  }
};

// Register API call
export const register = async (name, email, password, address) => {
  try {
    const response = await BaseService.post("/api/auth/register", {
      name,
      email,
      password,
      address
    });
    return response.data; // Adjust based on your backend's response structure
  } catch (error) {
    throw error.response?.data?.message || "Registration failed";
  }
};

export const updatePassword = async (currentPassword, newPassword) => {
  try {
    const response = await BaseService.put("/api/auth/password", {
      currentPassword,
      newPassword
    });
    return response.data;
  } catch (error) {
    console.log(error.response);
    throw error.response?.data?.message || "Password update failed";

  }
};

export const getUsers = async (params = {}) => {
  try {
    const response = await BaseService.get("/api/users", {
      params: {
        name: params.name || '',
        email: params.email || '',
        address: params.address || '',
        role: params.role || '',
        sortBy: params.sortBy || 'name',
        sortOrder: params.sortOrder || 'ASC',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch users";
  }
};
