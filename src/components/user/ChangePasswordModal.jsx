import React, { useState } from "react";
import FormCard from "../common/FormCard";
import Input from "../common/Input";
import Button from "../common/Button";
import { changeUserPassword } from "../../services/userService";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const ChangePasswordModal = ({ onClose }) => {
  const [loading, setLoading] = useState(false);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const[formError, setFormError]=useState('');

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.currentPassword || !form.newPassword || !form.confirmPassword) 
  {
    setFormError("All fields are required");
    return; 
  }

  if (form.newPassword !== form.confirmPassword) {
    setFormError("Password and confirm password do not match");
    return;
  }

  setFormError('');

  try
  {
    setLoading(true);
    
    const response = await changeUserPassword(form);
    toast.success(response.message);

    onClose();
  } 
  catch (error) 
  {
    console.log("error:", error.response?.data);
    const errorMessage = error?.response?.data?.message || 'Failed to change password';
    setFormError(errorMessage);
  }
  finally 
  {
    setLoading(false);
  }
};

  return (
    <div className="h-[500px]  rounded-lg flex items-center justify-center bg-white">

        <FormCard title="Change Password">

          <form onSubmit={handleSubmit}>
  
            <div className="relative">
              <Input
                label="Current Password"
                type={showCurrentPassword ? "text" : "password"}
                name="currentPassword"
                value={form.currentPassword}
                onChange={handleChange}
              />
              <span className="absolute right-3 top-10 cursor-pointer" onClick={() => setShowCurrentPassword(!showCurrentPassword)}>
                 {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="relative">
              <Input
                label="New Password"
                type={showNewPassword ? "text" : "password"}
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
              />
              <span className="absolute right-3 top-10 cursor-pointer" onClick={() => setShowNewPassword(!showNewPassword)}>
                 {showNewPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="relative">
              <Input
                label="Confirm Password"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
              />
              <span className="absolute right-3 top-10 cursor-pointer" onClick={() => setShowConfirmPassword(!showConfirmPassword)}> 
                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

             {formError && <p className='text-start text-red-600 my-2'>{formError}</p>}

            <Button type="submit" loading={loading}>
              Change Password
            </Button>

          </form>
        </FormCard>
      
    </div>
  );
};

export default ChangePasswordModal;