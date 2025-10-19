import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_URL = `${BACKEND_URL}/api`;

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (username, email, password) => {
    const response = await api.post('/auth/register', { username, email, password });
    return response.data;
  },
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('tibiaCharacter');
  },
};

// Characters API
export const charactersAPI = {
  getAll: async () => {
    const response = await api.get('/characters');
    return response.data;
  },
  create: async (name, charClass) => {
    const response = await api.post('/characters', { name, class: charClass });
    return response.data;
  },
  getById: async (characterId) => {
    const response = await api.get(`/characters/${characterId}`);
    return response.data;
  },
  updatePosition: async (characterId, x, y) => {
    const response = await api.put(`/characters/${characterId}/position`, { x, y });
    return response.data;
  },
  updateStats: async (characterId, stats) => {
    const response = await api.put(`/characters/${characterId}/stats`, stats);
    return response.data;
  },
};

// Skills API
export const skillsAPI = {
  getSkills: async (characterId) => {
    const response = await api.get(`/characters/${characterId}/skills`);
    return response.data;
  },
};

// Inventory API
export const inventoryAPI = {
  getInventory: async (characterId) => {
    const response = await api.get(`/characters/${characterId}/inventory`);
    return response.data;
  },
  useItem: async (characterId, itemId) => {
    const response = await api.post(`/characters/${characterId}/inventory/use`, { item_id: itemId });
    return response.data;
  },
};

// Spells API
export const spellsAPI = {
  getAll: async () => {
    const response = await api.get('/spells');
    return response.data;
  },
  castSpell: async (characterId, spellId) => {
    const response = await api.post(`/characters/${characterId}/cast-spell`, { spell_id: spellId });
    return response.data;
  },
};

// Combat API
export const combatAPI = {
  getMonsters: async () => {
    const response = await api.get('/game/monsters');
    return response.data;
  },
  attack: async (characterId, monsterId) => {
    const response = await api.post('/combat/attack', { character_id: characterId, monster_id: monsterId });
    return response.data;
  },
};

// Chat API
export const chatAPI = {
  getMessages: async (limit = 50, offset = 0) => {
    const response = await api.get('/chat/messages', { params: { limit, offset } });
    return response.data;
  },
  sendMessage: async (characterId, message, type = 'local') => {
    const response = await api.post('/chat/send', { character_id: characterId, message, type });
    return response.data;
  },
};

export default api;
