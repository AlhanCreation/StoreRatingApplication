import BaseService from "./BaseService";

export const getStores = async (params = {}) => {
  try {
    const response = await BaseService.get("/api/stores", {
      params: {
        name: params.name || '',
        address: params.address || '',
        sortBy: params.sortBy || 'name',
        sortOrder: params.sortOrder || 'ASC',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch stores";
  }
};

export const getStoreById = async (id) => {
  try {
    const response = await BaseService.get(`/api/stores/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch store";
  }
};

export const getStoreDashboard = async () => {
  try {
    const response = await BaseService.get("/api/stores/dashboard");
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch store dashboard";
  }
};