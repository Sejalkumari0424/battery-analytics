import axios from 'axios';

// Use proxy in development, full URL in production
const BASE_URL = import.meta.env.DEV 
  ? '' // Use Vite proxy in development
  : 'https://zenfinity-intern-api-104290304048.europe-west1.run.app';

// Authorized IMEIs
export const AUTHORIZED_IMEIS = [
  '865044073967657',
  '865044073949366'
];

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Add request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

export const batteryAPI = {
  // Get summary of all accessible batteries
  getSummary: async (imei = null) => {
    try {
      const params = imei ? { imei } : {};
      const response = await api.get('/api/snapshots/summary', { params });
      return response.data;
    } catch (error) {
      console.error('Failed to get summary:', error);
      // Return mock data if API fails for demo purposes
      return AUTHORIZED_IMEIS.map(imei => ({
        imei,
        total_cycles: 'N/A',
        avg_health: 'N/A',
        last_updated: new Date().toISOString()
      }));
    }
  },

  // Get cycle snapshots for a specific battery
  getSnapshots: async (imei, limit = 100, offset = 0) => {
    const response = await api.get('/api/snapshots', {
      params: { imei, limit, offset }
    });
    return response.data;
  },

  // Get latest cycle snapshot for a battery
  getLatestSnapshot: async (imei) => {
    const response = await api.get(`/api/snapshots/${imei}/latest`);
    return response.data;
  },

  // Get specific cycle data
  getCycleData: async (imei, cycleNumber) => {
    const response = await api.get(`/api/snapshots/${imei}/cycles/${cycleNumber}`);
    return response.data;
  },

  // Get all cycles for analysis (paginated)
  getAllCycles: async (imei) => {
    let allCycles = [];
    let offset = 0;
    const limit = 100;
    let hasMore = true;

    while (hasMore) {
      try {
        const response = await batteryAPI.getSnapshots(imei, limit, offset);
        const cycles = Array.isArray(response) ? response : response.data || [];
        
        if (cycles.length === 0) {
          hasMore = false;
        } else {
          allCycles = [...allCycles, ...cycles];
          offset += limit;
          
          // Prevent infinite loops
          if (cycles.length < limit) {
            hasMore = false;
          }
        }
      } catch (error) {
        console.error('Error fetching cycles:', error);
        hasMore = false;
      }
    }

    return allCycles;
  }
};

export default api;