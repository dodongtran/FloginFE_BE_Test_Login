import axios from "axios";

const API_URL = "http://localhost:8081/api/auth";

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const loginService = async (username, password) => {
  try {
    const response = await axiosInstance.post("/login", {
      username,
      password,
    });
    
    // Backend trả về string message trực tiếp
    if (response.status === 200) {
      // Lưu token vào localStorage nếu backend cung cấp
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      return response.data.message || "Đăng nhập thành công!";
    }
  } catch (error) {
    if (error.response) {
      // Server trả về lỗi
      throw new Error(error.response.data || "Invalid credentials");
    } else if (error.message) {
      throw new Error(error.message);
    } else {
      throw new Error("Đã có lỗi xảy ra. Vui lòng thử lại.");
    }
  }
};