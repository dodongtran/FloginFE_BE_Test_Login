import React, { useState } from "react";
import "./Login.css";
import { loginService } from "../../services/authService";
import { validateLogin } from "../../utils/validation";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Xóa lỗi của field đang nhập
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError("");
    setSuccessMessage("");
    
    // 1. Client-side Validation
    const validation = validateLogin(formData.username, formData.password);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // 2. Call API
    setIsLoading(true);
    try {
      const result = await loginService(formData.username, formData.password);
      setSuccessMessage(result); // Backend trả về chuỗi text success
      setErrors({});
      
      // Redirect to dashboard sau 1 giây
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1000);
    } catch (err) {
      setGeneralError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card fade-in">
        <h2 className="login-title">Hệ Thống Đăng Nhập</h2>
        
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="username">Tên đăng nhập</label>
            <input
              type="text"
              id="username"
              name="username"
              data-testid="username-input"
              className={errors.username ? "input-error error" : ""}
              value={formData.username}
              onChange={handleChange}
              placeholder="Nhập tên đăng nhập..."
            />
            {errors.username && <span className="field-error" data-testid="username-error">{errors.username}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Mật khẩu</label>
            <input
              type="password"
              id="password"
              name="password"
              data-testid="password-input"
              className={errors.password ? "input-error error" : ""}
              value={formData.password}
              onChange={handleChange}
              placeholder="Nhập mật khẩu..."
            />
            {errors.password && <span className="field-error" data-testid="password-error">{errors.password}</span>}
          </div>

          {generalError && <div className="alert alert-error shake" data-testid="error-message">{generalError}</div>}
          {successMessage && <div className="alert alert-success" data-testid="login-message">{successMessage}</div>}

          <button type="submit" className="btn-submit" data-testid="login-button" disabled={isLoading}>
            {isLoading ? "Đang xử lý..." : "Đăng Nhập"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;