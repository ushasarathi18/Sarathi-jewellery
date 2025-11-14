import React, { useState } from "react";

const ForgotPasswordPage = ({ onGoToLogin }) => {
  const [step, setStep] = useState(1); // Step 1: Email verification, Step 2: New password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleEmailSubmit = () => {
    // Check if email exists in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userExists = users.some(user => user.email === email);
    
    if (!userExists) {
      // Email not found - show error message
      setMessage("Email not found. Please register for an account.");
      return;
    }
    
    // Email found - proceed to password reset
    setMessage("");
    setStep(2);
  };

  const handlePasswordReset = () => {
    // Validate passwords match
    if (password !== confirmPassword) {
      setMessage("Passwords don't match");
      return;
    }
    
    // Update user's password in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(user => {
      if (user.email === email) {
        return { ...user, password: password };
      }
      return user;
    });
    
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    alert("Password reset successful! Please login with your new password.");
    onGoToLogin();
  };

  return (
    <div className="login-page">
      <h2>Forgot Password</h2>
      
      {message && (
        <div style={{ color: "red", marginBottom: "15px" }}>
          {message}
        </div>
      )}
      
      {step === 1 ? (
        // Step 1: Email verification
        <div className="form-group">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button onClick={handleEmailSubmit}>Continue</button>
        </div>
      ) : (
        // Step 2: New password
        <div className="form-group">
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button onClick={handlePasswordReset}>Reset Password</button>
        </div>
      )}
      
      <p style={{ marginTop: "15px" }}>
        <span
          onClick={onGoToLogin}
          style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
        >
          Back to Login
        </span>
      </p>
    </div>
  );
};

export default ForgotPasswordPage;