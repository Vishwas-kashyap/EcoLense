import { ExposureThresholds, ExposureLevel } from '../types';

export const EXPOSURE_THRESHOLDS: ExposureThresholds = {
  low: { min: 0, max: 500 },
  moderate: { min: 501, max: 1500 },
  high: { min: 1501, max: Infinity },
};

export const EXPOSURE_LEVEL_CONFIG = {
  low: {
    label: 'Low',
    color: '#22c55e',
    bgColor: '#dcfce7',
    icon: '🟢',
    description: 'Your pollution exposure is within safe limits.',
    recommendation: 'Keep up the good work! Continue monitoring your exposure.',
  },
  moderate: {
    label: 'Moderate',
    color: '#eab308',
    bgColor: '#fef3c7',
    icon: '🟡',
    description: 'Your exposure is elevated. Consider reducing time in high-pollution areas.',
    recommendation: 'Try to limit outdoor activities during high AQI hours.',
  },
  high: {
    label: 'High',
    color: '#ef4444',
    bgColor: '#fee2e2',
    icon: '🔴',
    description: 'Your exposure is concerning. Take immediate action to reduce it.',
    recommendation: 'Avoid high-pollution areas, work from home if possible, and use air purifiers.',
  },
};

export const getExposureLevel = (exposureScore: number): ExposureLevel => {
  if (exposureScore <= EXPOSURE_THRESHOLDS.low.max) return 'low';
  if (exposureScore <= EXPOSURE_THRESHOLDS.moderate.max) return 'moderate';
  return 'high';
};

export const getExposureLevelConfig = (level: ExposureLevel) => {
  return EXPOSURE_LEVEL_CONFIG[level];
};

export const calculateExposure = (aqi: number, hours: number): number => {
  return aqi * hours;
};
