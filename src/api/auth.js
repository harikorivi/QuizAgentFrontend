import api from "./apiClient";

// Perform user login
export async function login(username, password) {
  try {
    const resp = await api.post("/api/auth/login", { username, password });
    return resp.data;
  } catch (e) {
    return { success: false, message: e.response?.data?.message || "Login failed" };
  }
}

// Perform user registration
export async function register(username, email, password) {
  try {
    const resp = await api.post("/api/auth/register", { username, email, password });
    return resp.data;
  } catch (e) {
    return { success: false, message: e.response?.data?.message || "Registration failed" };
  }
}
