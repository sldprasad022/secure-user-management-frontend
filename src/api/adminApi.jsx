import axiosInstance from "./axiosInstance";

export const getUserStats = () => {
  return axiosInstance.get("/admin/users/statistics");
};

export const getAllUsers = (page = 0, size = 10) => {
  return axiosInstance.get(`/admin/paginated-users?page=${page}&size=${size}`);
};

export const searchUsers = (keyword, page = 0, size = 10) => {
  return axiosInstance.get(`/admin/users/search?userName=${keyword}&page=${page}&size=${size}`);
};

export const getActiveUsers = (page = 0, size = 10) => {
  return axiosInstance.get(`/admin/users/active?page=${page}&size=${size}`);
};


export const getInactiveUsers = (page = 0, size = 10) => {
  return axiosInstance.get(`/admin/users/inactive?page=${page}&size=${size}`);
};


export const toggleUserStatus = (userId) => {
  return axiosInstance.post(`/admin/${userId}/toggle-user-status`);
};


export const deleteUser = (userId) => {
  return axiosInstance.delete(`/admin/delete-user/${userId}`);
};