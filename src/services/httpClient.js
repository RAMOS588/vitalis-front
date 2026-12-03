const API_BASE_URL = import.meta.env.VITE_API_URL || '[https://vitalis-backend-x6e6.onrender.com/api](https://vitalis-backend-x6e6.onrender.com/api)';
export async function httpRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Error HTTP ${response.status}`);
  }
  return response.json();
}
