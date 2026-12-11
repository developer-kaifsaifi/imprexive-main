
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

async function authRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}/auth${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.headers || {}),
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Authentication failed.");
  }

  return result;
}

export const loginRequest = (credentials) =>
  authRequest("/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

export const logoutRequest = () =>
  authRequest("/logout", {
    method: "POST",
  });

export const getCurrentUser = () =>
  authRequest("/me");
