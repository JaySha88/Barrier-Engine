// Core Types for Pharma Orchestration Platform

export interface Barrier {
  id: string;
  name: string;
  description: string;
  category: 'awareness' | 'knowledge' | 'attitude' | 'practice';
  severity: 'low' | 'medium' | 'high' | 'critical';
  plays: Play[];
}

export interface Play {
  id: string;
  name: string;
  description: string;
  channels: Channel[];
  frequency: string;
  duration: string;
  expectedImpact: number;
}

export interface Channel {
  type: 'field_rep' | 'email' | 'webinar' | 'speaker_program' | 'congress' | 'digital_ad';
  name: string;
}

export interface HCP {
  id: string;
  name: string;
  specialty: string;
  tier: 'A' | 'B' | 'C';
  affinity: number;
  totalPrescriptions: number;
  brandPrescriptions: number;
  barriers: string[];
  recentActivities: Activity[];
}

export interface Activity {
  id: string;
  type: string;
  date: string;
  description: string;
  channel: string;
}

export interface Journey {
  id: string;
  name: string;
  description: string;
  barriers: string[];
  triggers: Trigger[];
  touchpoints: Touchpoint[];
  status: 'draft' | 'active' | 'paused' | 'completed';
  hcpCount: number;
  conversionRate: number;
}

export interface Trigger {
  id: string;
  type: 'event' | 'time' | 'behavior';
  condition: string;
  description: string;
}

export interface Touchpoint {
  id: string;
  sequence: number;
  channel: Channel;
  content: string;
  waitTime: string;
}

export interface OrchestrationMetrics {
  activeJourneys: number;
  hcpsEngaged: number;
  touchpointsDelivered: number;
  avgEngagementRate: number;
  conversionRate: number;
}
