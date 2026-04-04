export const APP_NAME = 'EcoLens';
export const APP_TAGLINE = 'Track the pollution you actually breathe';
export const APP_VERSION = '1.0.0';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  
  ONBOARDING: {
    WELCOME: '/onboarding/welcome',
    LOCATIONS: '/onboarding/locations',
    PREFERENCES: '/onboarding/preferences',
  },
  
  DASHBOARD: '/dashboard',
  
  ACTIVITY: {
    LOG: '/activity',
    ADD: '/activity/add',
    DETAIL: '/activity/:id',
  },
  
  ANALYTICS: '/analytics',
  INSIGHTS: '/insights',
  
  LOCATIONS: {
    LIST: '/locations',
    ADD: '/locations/add',
    DETAIL: '/locations/:id',
  },
  
  PROFILE: {
    VIEW: '/profile',
    SETTINGS: '/settings',
    PRIVACY: '/privacy',
  },
  
  ABOUT: {
    ABOUT: '/about',
    HOW_IT_WORKS: '/how-it-works',
    FAQ: '/faq',
  },
} as const;

export const STORAGE_KEYS = {
  USER: 'ecolens_user',
  AUTH_TOKEN: 'ecolens_auth_token',
  ACTIVITIES: 'ecolens_activities',
  LOCATIONS: 'ecolens_locations',
  PREFERENCES: 'ecolens_preferences',
  ONBOARDING_COMPLETE: 'ecolens_onboarding_complete',
} as const;

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  TIMEOUT: 10000,
} as const;
