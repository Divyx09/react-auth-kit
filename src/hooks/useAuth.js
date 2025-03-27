import { useState } from "react";

const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const storeToken = (token, storage = "local") => {
    if (storage === "local") {
      localStorage.setItem("authToken", token);
    } else if (storage === "session") {
      sessionStorage.setItem("authToken", token);
    }
  };

  const handleAuthRequest = async ({ url, method = "POST", data }) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Authentication failed");
      }

      if (result.token) {
        storeToken(result.token, result.storageType);
      }

      return result;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    handleAuthRequest,
    clearToken: () => {
      localStorage.removeItem("authToken");
      sessionStorage.removeItem("authToken");
    },
  };
};

export default useAuth;
