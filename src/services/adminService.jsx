import {
  getUserStats,
  getAllUsers,
  searchUsers,
  getActiveUsers,
  getInactiveUsers,
  toggleUserStatus,
  deleteUser,
} from "../api/adminApi";


export const getAdminStats = async () => {
  try {
    const response = await getUserStats();
    return response.data;
  } catch (error) {
    console.error("Admin Stats Error", error);
    throw error;
  }
};


export const getAdminUsers = async (page, size) => {
  try {
    const response = await getAllUsers(page, size);
    return response.data;
  } catch (error) {
    console.error("Get Users Error", error);
    throw error;
  }
};


export const searchAdminUsers = async (keyword, page, size) => {
  try {
    const response = await searchUsers(keyword, page, size);
    return response.data;
  } catch (error) {
    console.error("Search Users Error", error);
    throw error;
  }
};


export const getAdminActiveUsers = async (page, size) => {
  try {
    const response = await getActiveUsers(page, size);
    return response.data;
  } catch (error) {
    console.error("Active Users Error", error);
    throw error;
  }
};


export const getAdminInactiveUsers = async (page, size) => {
  try {
    const response = await getInactiveUsers(page, size);
    return response.data;
  } catch (error) {
    console.error("Inactive Users Error", error);
    throw error;
  }
};


export const changeAdminUserStatus = async (userId) => {
  try {
    const response = await toggleUserStatus(userId);
    return response.data;
  } catch (error) {
    console.error("Toggle Status Error", error);
    throw error;
  }
};


export const deleteAdminUser = async (userId) => {
  try {
    const response = await deleteUser(userId);
    return response.data;
  } catch (error) {
    console.error("Delete User Error", error);
    throw error;
  }
};