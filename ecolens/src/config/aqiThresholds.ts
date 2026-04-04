import { AQICategory } from '../types';

export interface AQIThreshold {
  min: number;
  max: number;
  category: AQICategory;
  label: string;
  color: string;
  textColor: string;
  description: string;
}

export const AQI_THRESHOLDS: AQIThreshold[] = [
  {
    min: 0,
    max: 50,
    category: 'good',
    label: 'Good',
    color: '#22c55e',
    textColor: '#ffffff',
    description: 'Air quality is satisfactory, and air pollution poses little or no risk.',
  },
  {
    min: 51,
    max: 100,
    category: 'moderate',
    label: 'Moderate',
    color: '#eab308',
    textColor: '#000000',
    description: 'Air quality is acceptable. However, there may be a risk for some people.',
  },
  {
    min: 101,
    max: 150,
    category: 'unhealthy-sensitive',
    label: 'Unhealthy for Sensitive Groups',
    color: '#f97316',
    textColor: '#ffffff',
    description: 'Members of sensitive groups may experience health effects.',
  },
  {
    min: 151,
    max: 200,
    category: 'unhealthy',
    label: 'Unhealthy',
    color: '#ef4444',
    textColor: '#ffffff',
    description: 'Some members of the general public may experience health effects.',
  },
  {
    min: 201,
    max: 300,
    category: 'very-unhealthy',
    label: 'Very Unhealthy',
    color: '#9333ea',
    textColor: '#ffffff',
    description: 'Health alert: The risk of health effects is increased for everyone.',
  },
  {
    min: 301,
    max: 500,
    category: 'hazardous',
    label: 'Hazardous',
    color: '#7f1d1d',
    textColor: '#ffffff',
    description: 'Health warning of emergency conditions: everyone is more likely to be affected.',
  },
];

export const getAQICategory = (aqi: number): AQIThreshold => {
  const threshold = AQI_THRESHOLDS.find(
    (t) => aqi >= t.min && aqi <= t.max
  );
  return threshold || AQI_THRESHOLDS[AQI_THRESHOLDS.length - 1];
};

export const getAQIColor = (aqi: number): string => {
  return getAQICategory(aqi).color;
};
