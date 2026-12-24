
import type DateObject from "react-date-object";

export type AnalyticsDateRange = {
  start: DateObject | null;
  end: DateObject | null;
};

export type AnalyticsOverview = {
  total_events: number;
  occupied_events: number;
  available_events: number;
  error_events: number;
  occupancy_event_rate: number;
};

export type AnalyticsSlot = {
  parking_id: number;
  current_status: string;
  current_distance: number;
  total_events: number;
  occupied_events: number;
  available_events: number;
  error_events: number;
};

export type AnalyticsTimelineItem = {
  date: string;
  occupied: number;
  available: number;
  error: number;
  total: number;
};

export type AnalyticsSlotsResponse = {
  slots: AnalyticsSlot[];
};

export type AnalyticsTimelineResponse = {
  timeline: AnalyticsTimelineItem[];
};

export type AnalyticsData = {
  overview: AnalyticsOverview | null;
  slots: AnalyticsSlot[];
  timeline: AnalyticsTimelineItem[];
};
