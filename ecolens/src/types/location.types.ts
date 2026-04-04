export interface Location {
  id: string;
  name: string;
  type: LocationType;
  aqi: number;
  address?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  isCustom: boolean;
}

export type LocationType = 
  | 'home' 
  | 'office' 
  | 'gym' 
  | 'transit' 
  | 'outdoor' 
  | 'restaurant'
  | 'shopping'
  | 'other';

export interface AQIData {
  value: number;
  category: AQICategory;
  pollutants: {
    pm25?: number;
    pm10?: number;
    o3?: number;
    no2?: number;
    so2?: number;
    co?: number;
  };
  timestamp: Date;
}

export type AQICategory = 
  | 'good' 
  | 'moderate' 
  | 'unhealthy-sensitive' 
  | 'unhealthy' 
  | 'very-unhealthy' 
  | 'hazardous';
