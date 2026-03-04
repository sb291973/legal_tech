import { supabase } from "./supabase";

const BASE_URL = "http://localhost:5000";

export const apiFetch = async (endpoint, options = {}) => {
  const {
    data: { session }
  } = await supabase.auth.getSession();

  const token = session?.access_token;

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "API error");
  }

  return data;
};