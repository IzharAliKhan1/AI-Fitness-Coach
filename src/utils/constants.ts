export const SITE_CONFIG = {
  name: 'Modern Next.js Frontend',
  description: 'A modular and production-ready Next.js App Router frontend structure.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  USERS: '/users',
};
