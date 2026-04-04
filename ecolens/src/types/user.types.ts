export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
}

export interface UserProfile {
  userId: string;
  locations: string[]; // Array of location IDs
  preferences: UserPreferences;
}

export interface UserPreferences {
  defaultView: 'daily' | 'weekly' | 'monthly';
  notifications: boolean;
  units: 'metric' | 'imperial';
  theme: 'light' | 'dark' | 'auto';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
