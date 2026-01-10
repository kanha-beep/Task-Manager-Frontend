import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // replace with your backend URL
  withCredentials: true, // include cookies in requests
});


export default api;
