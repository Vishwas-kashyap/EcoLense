export interface ExposureCalculation {
  score: number;
  level: ExposureLevel;
  breakdown: ExposureBreakdown;
  timestamp: Date;
}

export type ExposureLevel = 'low' | 'moderate' | 'high';

export interface ExposureBreakdown {
  byLocation: LocationExposure[];
  byTimeOfDay: TimeExposure[];
  total: number;
}

export interface LocationExposure {
  locationId: string;
  locationName: string;
  exposure: number;
  percentage: number;
  aqi: number;
  timeSpent: number; // in hours
}

export interface TimeExposure {
  hour: number;
  exposure: number;
  activities: number; // number of activities in that hour
}

export interface ExposureThresholds {
  low: { min: number; max: number };
  moderate: { min: number; max: number };
  high: { min: number; max: number };
}

export interface DailyExposureSummary {
  date: Date;
  totalExposure: number;
  level: ExposureLevel;
  topLocation: string;
  activitiesCount: number;
}

export interface WeeklyExposureSummary {
  weekStart: Date;
  weekEnd: Date;
  totalExposure: number;
  averageDaily: number;
  level: ExposureLevel;
  trend: 'increasing' | 'decreasing' | 'stable';
  dailySummaries: DailyExposureSummary[];
}
