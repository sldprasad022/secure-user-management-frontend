import React, { useState } from "react";
import { loginUserAccount } from "../../services/authService";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigateTo = useNavigate();

  const [form, setForm] = useState({
    emailOrMobileNumber: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
  e.preventDefault();

  setLoading(true);

  try
  {
    const response = await loginUserAccount(form);

    const { token, userResponseDto } = response.data;

    sessionStorage.setItem("token", token);
    sessionStorage.setItem("role", userResponseDto.role);
    sessionStorage.setItem("user", JSON.stringify(userResponseDto));
    sessionStorage.setItem("userName", userResponseDto.userName);

    toast.success(response.message);

    if (userResponseDto.role === "ROLE_ADMIN")
    {
      navigateTo("/admin-dashboard");
    } 
    else if (userResponseDto.role === "ROLE_USER") 
    {
      navigateTo("/user-dashboard");
    }
  } 
  catch (error)
  {
    toast.error(error.response?.data?.message || "Login Failed");
  } 
  finally 
  {
    setLoading(false);
  }
};

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-700 font-[Roboto]">
      <form onSubmit={handleLogin} className="bg-white p-8 shadow-md rounded-xl w-96">
        <h2 className="text-xl font-bold mb-4 text-center ">Login</h2>

        <Input
          label="Email or Mobile"
          name="emailOrMobileNumber"
          value={form.emailOrMobileNumber}
          onChange={handleChange}
        />

        <div className="relative mb-4">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={handleChange}
          />

          <span className="absolute right-3 top-9 cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <div className="text-right mb-4">
          <Link to="/forgot-password" className="text-blue-600 text-sm hover:underline">
            Forgot Password?
          </Link>
        </div>

        <Button loading={loading}>Login</Button>

        
        <p className="text-sm mt-4 text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;