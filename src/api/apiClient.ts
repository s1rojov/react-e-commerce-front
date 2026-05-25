import axios from 'axios';

// Biz hozircha ochiq test API (masalan, DummyJSON) ishlatamiz
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Vue'dagi router guard yoki axios interceptor kabi:
// So'rov ketishidan oldin (masalan, token qo'shish uchun)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Javob qaytib kelgandagi xatoliklarni global ushlash
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Global xatoliklar (Masalan: 401 bo'lsa login sahifasiga otib yuborish)
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

export default apiClient;
