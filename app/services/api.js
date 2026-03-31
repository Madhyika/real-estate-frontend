const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";
const USER_ROLE = process.env.NEXT_PUBLIC_USER_ROLE || "user";

function getHeaders() {
  return {
    "Content-Type": "application/json",
    "x-user-role": USER_ROLE,
  };
}

function buildQueryString(params = {}) {
  const filteredParams = Object.entries(params).reduce((acc, [key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      acc[key] = String(value);
    }

    return acc;
  }, {});

  return new URLSearchParams(filteredParams).toString();
}

async function fetchJson(url) {
  const res = await fetch(url, {
    cache: "no-store",
    headers: getHeaders(),
  });

  if (!res.ok) {
    throw new Error(`API request failed with status ${res.status}`);
  }

  return res.json();
}

export async function getListings(params = {}) {
  const query = buildQueryString(params);
  const url = query ? `${BASE_URL}/listings?${query}` : `${BASE_URL}/listings`;

  return fetchJson(url);
}

export async function getListingById(id) {
  return fetchJson(`${BASE_URL}/listings/${id}`);
}
