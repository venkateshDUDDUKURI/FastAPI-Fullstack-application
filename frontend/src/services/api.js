const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

async function request(path, { method = "GET", body, token } = {}) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || data.message || "Request failed");
  }

  return data;
}

export const api = {
  baseUrl: API_BASE_URL,
  register: (payload) =>
    request("/register", {
      method: "POST",
      body: payload,
    }),
  login: (payload) =>
    request("/login", {
      method: "POST",
      body: payload,
    }),
  getProfile: (token) => request("/me", { token }),
  getStudents: (token) => request("/students", { token }),
  createStudent: (token, payload) =>
    request("/students", {
      method: "POST",
      token,
      body: payload,
    }),
  updateStudent: (token, id, payload) =>
    request(`/students/${id}`, {
      method: "PUT",
      token,
      body: payload,
    }),
  deleteStudent: (token, id) =>
    request(`/students/${id}`, {
      method: "DELETE",
      token,
    }),
};
