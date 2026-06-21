// src/pages/auth/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  initiateEmailRegistration,
  verifyEmailOtp,
  resendRegistrationOtp,
  registerUserAccount,
} from "../../services/authService";

import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const navigateTo = useNavigate();

  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    otp: "",
    userName: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const userNameRegex = /^[A-Za-z ]{3,20}$/;
  const mobileRegex = /^[6-9]\d{9}$/;
  const otpRegex = /^[0-9]{6}$/;
  const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,14}$/;

  const sendOtp = async () => {
    if (!emailRegex.test(form.email))
    {
      return toast.error("Enter valid email");
    }

    try 
    {
      const response = await initiateEmailRegistration({ email: form.email });
      toast.success(response.message);
      setOtpSent(true);
    } catch (error)
    {
      toast.error(error.response?.data?.message);
    }
  };

  const verifyOtpHandler = async () => {
    if (!otpRegex.test(form.otp))
    {
      return toast.error("Invalid OTP");
    }

    try 
    {
      const response = await verifyEmailOtp({
        email: form.email,
        otp: form.otp,
      });

      toast.success(response.message);
      setOtpVerified(true);
    }
    catch (error) 
    {
      toast.error(error.response?.data?.message);
    }
  };


  const resendOtpHandler = async () => {
    try
    {
      const response = await resendRegistrationOtp({ email: form.email });
      toast.success(response.message);
    } 
    catch (error) 
    {
      toast.error(err.response?.data?.message);
    }
  };

  const registerHandler = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!userNameRegex.test(form.userName)) 
    {
      newErrors.userName = "Invalid username (3-20 letters only)";
    }

    if (!mobileRegex.test(form.mobileNumber))
    {
      newErrors.mobileNumber = "Invalid mobile number";
    }

    if (!passwordRegex.test(form.password)) 
    {
      newErrors.password = "Weak password";
    }

    if (form.password !== form.confirmPassword)
    {
      newErrors.confirmPassword = "Password mismatch";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    if (!otpVerified)
    {
      return toast.error("Please verify OTP first");
    }

    setLoading(true);

    try {
      const payload = {
        userName: form.userName,
        email: form.email,
        mobileNumber: form.mobileNumber,
        password: form.password,
        confirmPassword: form.confirmPassword,
      };

      const response = await registerUserAccount(payload);

      toast.success(response.message);

      setForm({
        email: "",
        otp: "",
        userName: "",
        mobileNumber: "",
        password: "",
        confirmPassword: "",
      });

      setOtpSent(false);
      setOtpVerified(false);
      setErrors({});

      navigateTo("/");
    }
    catch (error) 
    {
      toast.error(error.response?.data?.message);
    } 
    finally 
    {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-600 font-[Roboto]">
      <form
        onSubmit={registerHandler}
        className="bg-white p-6 rounded-lg shadow-md w-96"
      >
        <h2 className="text-xl font-bold text-center mb-4">
          Register
        </h2>

        <input
          type="text"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          disabled={otpVerified}
          className="w-full border p-2 rounded mb-2"
        />

        {!otpSent && (
          <button
            type="button"
            onClick={sendOtp}
            className="text-blue-600 mb-3"
          >
            Send OTP
          </button>
        )}

        {otpSent && !otpVerified && (
          <>
            <input
              type="text"
              name="otp"
              placeholder="OTP"
              value={form.otp}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-2"
            />

            <div className="flex gap-2 mb-3">
              <button
                type="button"
                onClick={verifyOtpHandler}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Verify
              </button>

              <button
                type="button"
                onClick={resendOtpHandler}
                className="text-blue-600"
              >
                Resend
              </button>
            </div>
          </>
        )}

        {otpVerified && (
          <>
            <p className="text-green-600 mb-3">
              Email Verified ✔
            </p>

            <input
              name="userName"
              placeholder="Username"
              value={form.userName}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-2"
            />
            <p className="text-red-500 text-xs">
              {errors.userName}
            </p>

            <input
              name="mobileNumber"
              placeholder="Mobile Number"
              value={form.mobileNumber}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-2"
            />
            <p className="text-red-500 text-xs">
              {errors.mobileNumber}
            </p>

            <div className="relative mb-2">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              <span
                className="absolute right-3 top-2 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <p className="text-red-500 text-xs">
              {errors.password}
            </p>

            <div className="relative mb-3">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              <span
                className="absolute right-3 top-2 cursor-pointer"
                onClick={() =>setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <p className="text-red-500 text-xs">
              {errors.confirmPassword}
            </p>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded">
              {loading ? "Registering..." : "Register"}
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default Register;