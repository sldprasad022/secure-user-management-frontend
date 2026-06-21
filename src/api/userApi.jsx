import axiosInstance from "./axiosInstance";

export const getProfile = () => {
  return axiosInstance.get("/user/profile");
};

export const updateProfile = (data) => {
  return axiosInstance.put("/user/profile", data);
};

export const changePassword = (data) => {
  return axiosInstance.post("/user/change-password",data);
};