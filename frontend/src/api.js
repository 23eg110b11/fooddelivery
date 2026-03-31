// API Base URL - Uses environment variable for production, localhost for development
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function getAuthHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

async function handleJson(res) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }
  return res.json();
}

// ==================== AUTH API ====================
export const authAPI = {
  // Register new user
  register: async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return handleJson(res);
  },

  // Login user
  login: async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return handleJson(res);
  },
};

// ==================== MENU API ====================
export const menuAPI = {
  getAll: async () => {
    const token = localStorage.getItem('foodapp_token');
    if (!token) {
      throw new Error('No authentication token found');
    }
    const res = await fetch(`${API_BASE_URL}/menu`, {
      headers: getAuthHeaders(token),
    });
    return handleJson(res);
  },
};
