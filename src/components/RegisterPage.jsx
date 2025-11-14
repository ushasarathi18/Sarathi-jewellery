import React, { useState } from "react";

const RegisterPage = ({ onGoToLogin, onRegisterSuccess, onBackToCart }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegister = () => {
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      alert("Please fill in all required fields");
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match");
      return;
    }
    
    // Store user data in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    const userExists = users.some(user => user.email === formData.email);
    if (userExists) {
      alert("Email already registered. Please login instead.");
      return;
    }
    
    // Add new user
    users.push({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password, // In a real app, you'd encrypt this
      mobile: formData.mobile
    });
    
    localStorage.setItem('users', JSON.stringify(users));
    alert("Registration successful! Please login.");
    onGoToLogin(); // Redirect to login page
  };

  return (
    <div className="login-page">
      <h2>Create an Account</h2>
      <div className="form-group">
        <input
          type="text"
          placeholder="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          placeholder="Mobile Number"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />
        <button onClick={handleRegister}>Register to Continue</button>
      </div>

      <p style={{ marginTop: "15px" }}>
        Already have an account?{" "}
        <span
          onClick={onGoToLogin}
          style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
        >
          Log in!
        </span>
      </p>
      
      {onBackToCart && (
        <p style={{ marginTop: "10px" }}>
          <span
            onClick={onBackToCart}
            style={{ color: "gray", cursor: "pointer", textDecoration: "underline" }}
          >
            Back to Cart
          </span>
        </p>
      )}
    </div>
  );
};

export default RegisterPage;