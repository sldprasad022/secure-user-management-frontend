import React, { useEffect, useState } from "react";
import FormCard from "../common/FormCard";
import Input from "../common/Input";
import Button from "../common/Button";
import {
  getMyProfile,
  updateMyProfile,
} from "../../services/userService";
import { toast } from "react-toastify";

const UpdateProfileModal = ({ onClose }) => {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    userName: "",
    mobileNumber: "",
  });

  const[formError,setFormError]=useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try
    {
      const response = await getMyProfile();

      setForm({
        userName: response.data.userName,
        mobileNumber: response.data.mobileNumber,
      });
    }
    catch (error)
    {
      toast.error("Failed to load profile");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try
    {
        const payload = {
          userName: form.userName,
          mobileNumber: form.mobileNumber,
        };

      const response = await updateMyProfile(payload);

      toast.success(response.message);

      onClose();
    }
    catch (error) 
    {
      const errorMessage = error.response?.data?.message || "Profile update failed";
      setFormError(errorMessage)
    } 
    finally 
    {
      setLoading(false);
    }
  };

  return (
    <div className="h-[420px]  rounded-lg flex items-center justify-center bg-white">

        <FormCard title="Update Profile">

          <form onSubmit={handleSubmit}>

            <Input
              label="Username"
              name="userName"
              value={form.userName}
              onChange={handleChange}
            />

            <Input
              label="Mobile Number"
              name="mobileNumber"
              value={form.mobileNumber}
              onChange={handleChange}
            />

            {formError && <h1 className="text-red-500 text-xs py-2">{formError}</h1>}

            <Button loading={loading}>
              Update Profile
            </Button>

          </form>

        </FormCard>
     
    </div>
  );
};

export default UpdateProfileModal;