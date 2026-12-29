const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}/api/items${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(body.message || `Request failed (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

export const createItem = (item) => request('', { method: 'POST', body: JSON.stringify(item) });
export const getItems = () => request('');
export const getItem = (id) => request(`/${id}`);
export const updateItem = (id, updates) => request(`/${id}`, {
  method: 'PUT',
  body: JSON.stringify(updates),
});
export const deleteItem = (id) => request(`/${id}`, { method: 'DELETE' });
