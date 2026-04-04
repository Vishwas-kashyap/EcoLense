export interface Activity {
  id: string;
  userId: string;
  locationId: string;
  startTime: Date;
  endTime: Date;
  duration: number; // in hours
  aqi: number;
  exposure: number;
  notes?: string;
  createdAt: Date;
}

export interface ActivityInput {
  locationId: string;
  startTime: Date;
  endTime: Date;
  notes?: string;
}

export interface ActivityLog {
  activities: Activity[];
  totalExposure: number;
  averageAQI: number;
}

export interface ActivityStats {
  totalActivities: number;
  totalHours: number;
  mostVisitedLocation: string;
  averageExposure: number;
  peakExposureTime: string;
}
