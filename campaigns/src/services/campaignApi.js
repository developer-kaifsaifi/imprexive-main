
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://api.imprexive.io/api"
).replace(/\/$/, "");

const handleResponse = async (response) => {
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || result.error || "Something went wrong. Please try again."
    );
  }

  return result;
};

export const getCampaignBySlug = async (slug) => {
  const response = await fetch(
    `${API_BASE_URL}/campaigns/${encodeURIComponent(slug)}`
  );

  return handleResponse(response);
};

export const registerForCampaign = async (slug, formData) => {
  const response = await fetch(
    `${API_BASE_URL}/campaigns/${encodeURIComponent(slug)}/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    }
  );

  return handleResponse(response);
};
