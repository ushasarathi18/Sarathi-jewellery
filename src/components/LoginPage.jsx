import React, { useState } from "react";

const LoginPage = ({ onLoginSuccess, onGoToRegister, onGoToForgotPassword }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = () => {
    if (!formData.email || !formData.password) {
      alert("Please enter both email and password");
      return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user with matching email and password
    const user = users.find(
      user => user.email === formData.email && user.password === formData.password
    );
    
    if (user) {
      // Store current user in localStorage/sessionStorage
      localStorage.setItem('currentUser', JSON.stringify(user));
      onLoginSuccess(); // Proceed to next page
    } else {
      alert("Invalid email or password. Please try again or register.");
    }
  };

  return (
    <div className="login-page">
      <h2>Login</h2>
      <div className="form-group">
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />

        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              color: "#007bff",
              fontWeight: "bold",
            }}
          >
            {showPassword ? "HIDE" : "SHOW"}
          </span>
        </div>

        <button onClick={handleLogin}>Login to Continue</button>

        <p style={{ marginTop: "10px", textAlign: "right", fontSize: "14px" }}>
          <a 
            onClick={onGoToForgotPassword} 
            style={{ color: "#007bff", cursor: "pointer" }}
          >
            Forgot Password?
          </a>
        </p>
      </div>
      
      <p style={{ marginTop: "15px" }}>
        Don't have an account?{" "}
        <span
          onClick={onGoToRegister}
          style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
        >
          Register now!
        </span>
      </p>
    </div>
  );
};

export default LoginPage;