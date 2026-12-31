

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://api.imprexive.io/api"
).replace(/\/$/, "");

const CAMPAIGN_URL = `${API_URL}/campaigns`;

async function campaignRequest(endpoint, options = {}) {
  const response = await fetch(`${CAMPAIGN_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid response received from server.");
  }

  if (!response.ok) {
    throw new Error(
      result.message || "Something went wrong. Please try again."
    );
  }

  return result;
}

// ADMIN: Create campaign
export const createCampaign = (campaignData) =>
  campaignRequest("", {
    method: "POST",
    body: JSON.stringify(campaignData),
  });

// PUBLIC: Get campaign details using slug
export const getCampaignBySlug = (slug) =>
  campaignRequest(`/${encodeURIComponent(slug)}`);

// PUBLIC: Register for campaign
export const registerForCampaign = (slug, registrationData) =>
  campaignRequest(`/${encodeURIComponent(slug)}/register`, {
    method: "POST",
    body: JSON.stringify(registrationData),
  });



  // ADMIN: Get all campaigns
export const getAllCampaigns = (params = {}) => {
  const query = new URLSearchParams({
    page: params.page || 1,
    limit: params.limit || 100,
    ...(params.status ? { status: params.status } : {}),
  });

  return campaignRequest(`/admin?${query.toString()}`);
};


// ADMIN / BUSINESS_HEAD: Get campaign by ID
export const getCampaignById = (id) =>
  campaignRequest(`/admin/${encodeURIComponent(id)}`);


// ADMIN: Update campaign
export const updateCampaign = (id, campaignData) =>
  campaignRequest(`/admin/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(campaignData),
  });


// ADMIN: Update campaign status
export const updateCampaignStatus = (id, status) =>
  campaignRequest(`/admin/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });




  // Get all campaign registrations
export const getAllRegistrations = (params = {}) => {
  const query = new URLSearchParams({
    page: params.page || 1,
    limit: params.limit || 20,
    ...(params.campaignId ? { campaignId: params.campaignId } : {}),
    ...(params.search ? { search: params.search } : {}),
  });

  return campaignRequest(`/admin/registrations?${query.toString()}`);
};

// Get registration details by ID
export const getRegistrationById = (id) =>
  campaignRequest(`/admin/registrations/${encodeURIComponent(id)}`);