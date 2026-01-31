// src/api/lotApi.js
import api from './index';

export const lotApi = {
  // Récupérer tous les lots avec infos clients
  getAll: () => api.get('/lots'),

  // Créer un nouveau lot
  create: (lotData) => api.post('/lots', lotData),

  // Statistiques dashboard
  getStats: () => api.get('/dashboard/stats'),
};