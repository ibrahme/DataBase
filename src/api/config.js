// src/api/config.js
export const API_CONFIG = {
  // Таймауты для разных типов запросов
  timeouts: {
    default: 30000,
    upload: 60000,
    download: 60000,
  },

  // Максимальное количество повторных попыток
  maxRetries: 3,

  // Задержка между повторными попытками
  retryDelay: 1000,

  // Статусы, при которых не нужно повторять запрос
  noRetryStatuses: [400, 401, 403, 404, 422],

  // Базовые заголовки
  headers: {
    'X-Application': 'CRM-System',
    'X-Version': '1.0.0',
  },
};

// Конфигурация для разных сред
export const ENV_CONFIG = {
  development: {
    apiUrl: 'http://localhost:3000/api',
    enableLogs: true,
  },
  staging: {
    apiUrl: 'https://staging-api.example.com/api',
    enableLogs: true,
  },
  production: {
    apiUrl: 'https://api.example.com/api',
    enableLogs: false,
  },
};

// Получение конфигурации для текущей среды
export const getCurrentEnvConfig = () => {
  const env = process.env.NODE_ENV || 'development';
  return ENV_CONFIG[env] || ENV_CONFIG.development;
};