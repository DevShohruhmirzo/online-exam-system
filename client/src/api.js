import axios from "axios";
export default axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "https://online-exam-api-39ai.onrender.com/api" : "http://localhost:5000/api"),
});