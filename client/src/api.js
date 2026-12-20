const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Something went wrong");
  return result;
}

export const getApplications = (params = "") => request(`/applications${params}`);
export const addApplication = (data) => request("/applications", {
  method: "POST", body: JSON.stringify(data)
});
export const editApplication = (id, data) => request(`/applications/${id}`, {
  method: "PUT", body: JSON.stringify(data)
});
export const removeApplication = (id) => request(`/applications/${id}`, { method: "DELETE" });
