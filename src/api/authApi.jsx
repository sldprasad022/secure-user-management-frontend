import authAxiosInstance from "./authAxiosInstance";

export const sendOtp = (data) =>
  authAxiosInstance.post("/auth/register/send-otp", data);

export const verifyOtp = (data) =>
  authAxiosInstance.post("/auth/register/verify-otp", data);

export const resendOtp = (data) =>
  authAxiosInstance.post("/auth/register/resend-otp", data);

export const registerUser = (data) =>
  authAxiosInstance.post("/auth/register", data);

export const loginUser = (data) =>
  authAxiosInstance.post("/auth/login", data);

export const forgotPasswordSendOtp = (data) =>
  authAxiosInstance.post("/auth/forgot-password/send-otp", data);

export const resendForgotPasswordOtp = (data) =>
  authAxiosInstance.post("/auth/forgot-password/resend-otp", data);

export const resetPassword = (data) =>
  authAxiosInstance.post("/auth/forgot-password/reset", data);