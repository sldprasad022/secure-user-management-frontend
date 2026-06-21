import {
  sendOtp,
  verifyOtp,
  resendOtp,
  registerUser,
  loginUser,
  forgotPasswordSendOtp,
  resendForgotPasswordOtp,
  resetPassword,
} from "../api/authApi";

export const initiateEmailRegistration = async (data) => {
  try {
    const res = await sendOtp(data);
    return res.data;
  } catch (err) {
    console.error("Send OTP error", err);
    throw err;
  }
};

export const verifyEmailOtp = async (data) => {
  try {
    const res = await verifyOtp(data);
    return res.data;
  } catch (err) {
    console.error("Verify OTP error", err);
    throw err;
  }
};

export const resendRegistrationOtp = async (data) => {
  try {
    const res = await resendOtp(data);
    return res.data;
  } catch (err) {
    console.error("Resend OTP error", err);
    throw err;
  }
};

export const registerUserAccount = async (data) => {
  try {
    const res = await registerUser(data);
    return res.data;
  } catch (err) {
    console.error("Register error", err); 
    throw err;
  }
};

export const loginUserAccount = async (data) => {
  try {
    const res = await loginUser(data);
    return res.data;
  } catch (err) {
    console.error("Login error", err);
    throw err;
  }
}

export const sendForgotPasswordOtp = async (data) => {
  try {
    const res = await forgotPasswordSendOtp(data);
    return res.data;
  } catch (err) {
    throw err;
  }
};

export const resendForgotOtp = async (data) => {
  try {
    const res = await resendForgotPasswordOtp(data);
    return res.data;
  } catch (err) {
    throw err;
  }
};

export const resetUserPassword = async (data) => {
  try {
    const res = await resetPassword(data);
    return res.data;
  } catch (err) {
    throw err;
  }
};
  
