import axios from "axios";

const authAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export default authAxiosInstance;
