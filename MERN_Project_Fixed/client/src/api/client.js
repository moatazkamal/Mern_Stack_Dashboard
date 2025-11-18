import axios from "axios";

export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5001";

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  // withCredentials: true, // <- uncomment if your backend uses httpOnly cookies
});

// Helper to attach bearer token (if you store a JWT string)
export function authHeaders(token) {
  return { headers: { Authorization: `Bearer ${token}` } };
}
