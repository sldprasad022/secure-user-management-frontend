import {
  getProfile,
  updateProfile,
  changePassword,
} from "../api/userApi";

export const getMyProfile = async () => {
  try {
    const res = await getProfile();
    return res.data;
  } catch (err) {
    console.error("Get Profile Error", err);
    throw err;
  }
};

export const updateMyProfile = async (data) => {
  try {
    const res = await updateProfile(data);
    return res.data;
  } catch (err) {
    console.error("Update Profile Error", err);
    throw err;
  }
};

export const changeUserPassword = async (data) => {
  try {
    const res = await changePassword(data);
    return res.data;
  } catch (err) {
    console.error("Change Password Error", err);
    throw err;
  }
};