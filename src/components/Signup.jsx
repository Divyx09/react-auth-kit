import React, { useState } from "react";
import useAuth from "../hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import "../styles/baseStyles.css";

const Signup = ({
  redirectPath = "/",
  customFields = [],
  styles = {},
  apiEndpoint = "/api/signup",
  onSuccess,
  onError,
  showLoginLink = true,
  showThemeToggle = true,
  children,
}) => {
  const [formData, setFormData] = useState({});
  const { handleAuthRequest, loading, error } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await handleAuthRequest({
        url: apiEndpoint,
        method: "POST",
        data: formData,
      });

      if (response.success) {
        onSuccess?.(response);
        window.location.href = redirectPath;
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
        <h2 className='auth-title'>Create Account</h2>

        {error && (
          <div className='auth-message auth-error' style={styles.errorMessage}>
            {error}
          </div>
        )}

        <input
          type='email'
          name='email'
          required
          className='auth-input'
          style={styles.input}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder='Email'
          disabled={loading}
        />

        <input
          type='password'
          name='password'
          required
          className='auth-input'
          style={styles.input}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          placeholder='Password'
          disabled={loading}
        />

        {customFields.map((field) => (
          <input
            key={field.name}
            className='auth-input'
            style={styles.input}
            {...field}
            onChange={(e) =>
              setFormData({
                ...formData,
                [field.name]: e.target.value,
              })
            }
            disabled={loading}
          />
        ))}

        <button
          type='submit'
          className='auth-button'
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Creating account..." : "Sign Up"}
        </button>

        {showLoginLink && (
          <div className='auth-footer'>
            Already have an account?{" "}
            <a href='/login' className='auth-link' style={styles.link}>
              Login
            </a>
          </div>
        )}

        {children}
      </form>
    </div>
  );
};

export default Signup;
