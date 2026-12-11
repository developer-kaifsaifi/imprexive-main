
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const INVENTORY_URL = `${API_URL}/inventory`;

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${INVENTORY_URL}${endpoint}`, {
    ...options,
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export const getInventory = (params = {}) => {
  const query = new URLSearchParams(params).toString();

  return apiRequest(query ? `?${query}` : "");
};

export const createInventory = (formData) =>
  apiRequest("/", {
    method: "POST",
    body: formData,
  });

export const getDispatches = () =>
  apiRequest("/dispatch");

export const createDispatch = (payload) =>
  apiRequest("/dispatch", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

export const getReturns = () =>
  apiRequest("/return");

export const createReturn = (payload) =>
  apiRequest("/return", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
