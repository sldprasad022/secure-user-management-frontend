import React, { useState } from "react";
import {
  sendForgotPasswordOtp,
  resendForgotOtp,
  resetUserPassword,
} from "../../services/authService";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

import { FaEye, FaEyeSlash } from "react-icons/fa";

const ForgotPassword = () => {
  const navigateTo = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [showNewPassword, setShowNewPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  const handleSendOtp = async () => {
    if (!form.email) 
    {
      return toast.error("Email is required");
    }
    try
    {
      setLoading(true);

      const response = await sendForgotPasswordOtp({
        email: form.email,
      });
      toast.success(response.message);
      setStep(2);
    }
    catch (error) 
    {
      toast.error(error?.response?.data?.message ||"Failed to send OTP");
    }
    finally 
    {
      setLoading(false);
    }
  };


  const handleResendOtp = async () => {
    try
    {
      const response = await resendForgotOtp({
        email: form.email,
      });
      toast.success(response.message);
    }
     catch (error) 
     {
      toast.error(error?.response?.data?.message || "Failed to resend OTP");
    }
  };


  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!form.otp ||!form.newPassword ||!form.confirmPassword) 
    {
      return toast.error("All fields are required");
    }
    if (form.newPassword !== form.confirmPassword) 
    {
      return toast.error( "Password and Confirm Password do not match");
    }
    try 
    {
      setLoading(true);

      const response = await resetUserPassword(form);

      toast.success(response.message);

      navigateTo("/");
    }
    catch (error) 
    {
      toast.error(error?.response?.data?.message ||"Password reset failed");
    }
    finally 
    {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 font-[Roboto]">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

        <h2 className="text-3xl font-bold text-center mb-2">
          Forgot Password
        </h2>

        {/* Step 1 */}
        {step === 1 && (
          <>
            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
            />

            <Button onClick={handleSendOtp}loading={loading}>
              Send OTP
            </Button>

            <div className="text-center mt-4">
              <Link to="/" className="text-blue-600 hover:underline">
                Back to Login
              </Link>
            </div>
          </>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <form onSubmit={handleResetPassword}>

            <Input
              label="OTP"
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={form.otp}
              onChange={handleChange}
            />

            <div className="relative">
              <Input
                label="New Password"
                type={showNewPassword ? "text" : "password"}
                name="newPassword"
                placeholder="Enter New Password"
                value={form.newPassword}
                onChange={handleChange}
              />
              <span
                className="absolute right-3 top-10 cursor-pointer"
                onClick={() =>setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? (<FaEyeSlash />) : (<FaEye />)}
              </span>
            </div>

            <div className="relative">
              <Input
                label="Confirm Password"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
              />

              <span
                className="absolute right-3 top-10 cursor-pointer"
                onClick={() => setShowConfirmPassword( !showConfirmPassword)}>
                {showConfirmPassword ? (<FaEyeSlash />) : (<FaEye />)}
              </span>
            </div>

            <Button type="submit"loading={loading}>
              Reset Password
            </Button>

            <button type="button" onClick={handleResendOtp} className="w-full mt-4 text-blue-600 hover:underline">
              Resend OTP
            </button>

            <div className="text-center mt-4">
              <Link to="/" className="text-blue-600 hover:underline">
                Back to Login
              </Link>
            </div>

          </form>
        )}
      </div>

    </div>
  );
};

export default ForgotPassword;