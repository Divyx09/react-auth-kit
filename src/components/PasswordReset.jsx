import React, { useState } from "react";
import useAuth from "../hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import "../styles/baseStyles.css";

const PasswordReset = ({
  redirectPath = "/login",
  styles = {},
  apiEndpoint = "/api/reset-password",
  onSuccess,
  onError,
  showThemeToggle = true,
  children,
}) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const { handleAuthRequest, loading, error } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
      }

      const response = await handleAuthRequest({
        url: apiEndpoint,
        method: "POST",
        data: {
          password,
          token: new URLSearchParams(window.location.search).get("token"),
        },
      });

      if (response.success) {
        setMessage("Password reset successfully! Redirecting...");
        onSuccess?.(response);
        setTimeout(() => {
          window.location.href = redirectPath;
        }, 2000);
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
        <h2 className='auth-title'>Set New Password</h2>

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
          type='password'
          name='password'
          required
          className='auth-input'
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder='New Password'
          disabled={loading}
        />

        <input
          type='password'
          name='confirmPassword'
          required
          className='auth-input'
          style={styles.input}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder='Confirm New Password'
          disabled={loading}
        />

        <button
          type='submit'
          className='auth-button'
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>

        {children}
      </form>
    </div>
  );
};

export default PasswordReset;
