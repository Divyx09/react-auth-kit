import React, { useState } from "react";
import useAuth from "../hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import "../styles/baseStyles.css";

const ForgotPassword = ({
  redirectPath = "/login",
  styles = {},
  apiEndpoint = "/api/forgot-password",
  onSuccess,
  onError,
  showLoginLink = true,
  showThemeToggle = true,
  children,
}) => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { handleAuthRequest, loading, error } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await handleAuthRequest({
        url: apiEndpoint,
        method: "POST",
        data: { email },
      });

      if (response.success) {
        setMessage(
          response.message || "Password reset instructions sent to your email",
        );
        onSuccess?.(response);
      }
    } catch (err) {
      onError?.(err.message);
    }
  };

  return (
    <div className='auth-form-container'>
      {showThemeToggle && (
        <div className='auth-toggle-container'>
          <button className='auth-toggle' onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      )}

      <form className='auth-form' style={styles.form} onSubmit={handleSubmit}>
        <h2 className='auth-title'>Reset Password</h2>

        {error && (
          <div className='auth-message auth-error' style={styles.errorMessage}>
            {error}
          </div>
        )}

        {message && (
          <div
            className='auth-message auth-success'
            style={styles.successMessage}
          >
            {message}
          </div>
        )}

        <input
          type='email'
          name='email'
          required
          className='auth-input'
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='Enter your email'
          disabled={loading}
        />

        <button
          type='submit'
          className='auth-button'
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Sending..." : "Reset Password"}
        </button>

        {showLoginLink && (
          <div className='auth-footer'>
            <a href='/login' className='auth-link' style={styles.link}>
              Back to Login
            </a>
          </div>
        )}

        {children}
      </form>
    </div>
  );
};

export default ForgotPassword;
