import { Barrier, HCP, Journey } from '@/types';

export const mockBarriers: Barrier[] = [
  {
    id: 'B1',
    name: 'Low Disease State Awareness',
    description: 'HCP has limited understanding of disease pathophysiology and patient identification criteria',
    category: 'awareness',
    severity: 'high',
    plays: [
      {
        id: 'P1',
        name: 'Disease Education Campaign',
        description: 'Multi-touch educational program focusing on disease pathophysiology',
        channels: [
          { type: 'field_rep', name: 'In-person Detail' },
          { type: 'webinar', name: 'Expert Webinar Series' },
          { type: 'email', name: 'Clinical Digest' },
        ],
        frequency: '2x per month',
        duration: '3 months',
        expectedImpact: 75,
      },
    ],
  },
  {
    id: 'B2',
    name: 'Competitive Product Preference',
    description: 'HCP has established preference for competitor products based on prior experience',
    category: 'attitude',
    severity: 'critical',
    plays: [
      {
        id: 'P2',
        name: 'Comparative Effectiveness Program',
        description: 'Evidence-based comparison highlighting product advantages',
        channels: [
          { type: 'speaker_program', name: 'Peer-to-Peer Dinner' },
          { type: 'field_rep', name: 'Study Data Review' },
        ],
        frequency: '1x per month',
        duration: '6 months',
        expectedImpact: 65,
      },
    ],
  },
  {
    id: 'B3',
    name: 'Limited Product Knowledge',
    description: 'Insufficient understanding of product efficacy, safety profile, and dosing',
    category: 'knowledge',
    severity: 'high',
    plays: [
      {
        id: 'P3',
        name: 'Clinical Data Immersion',
        description: 'Deep dive into clinical trial data and real-world evidence',
        channels: [
          { type: 'field_rep', name: 'Clinical Discussion' },
          { type: 'congress', name: 'Congress Booth Visit' },
          { type: 'digital_ad', name: 'Targeted Email Campaign' },
        ],
        frequency: '3x per month',
        duration: '2 months',
        expectedImpact: 80,
      },
    ],
  },
  {
    id: 'B4',
    name: 'Prescribing Inertia',
    description: 'Reluctance to change current prescribing patterns despite awareness',
    category: 'practice',
    severity: 'medium',
    plays: [
      {
        id: 'P4',
        name: 'Practice Change Support',
        description: 'Hands-on support to facilitate first prescription',
        channels: [
          { type: 'field_rep', name: 'Starter Kit Delivery' },
          { type: 'email', name: 'Practice Tips' },
        ],
        frequency: 'As needed',
        duration: '1 month',
        expectedImpact: 70,
      },
    ],
  },
];

export const mockHCPs: HCP[] = [
  {
    id: 'HCP001',
    name: 'Dr. Sarah Mitchell',
    specialty: 'Endocrinology',
    tier: 'A',
    affinity: 85,
    totalPrescriptions: 450,
    brandPrescriptions: 120,
    barriers: ['B2', 'B3'],
    recentActivities: [
      {
        id: 'A1',
        type: 'Speaker Program',
        date: '2025-10-10',
        description: 'Attended peer-to-peer dinner on diabetes management',
        channel: 'speaker_program',
      },
      {
        id: 'A2',
        type: 'Field Visit',
        date: '2025-10-08',
        description: 'In-office detail on latest clinical data',
        channel: 'field_rep',
      },
    ],
  },
  {
    id: 'HCP002',
    name: 'Dr. James Patterson',
    specialty: 'Cardiology',
    tier: 'A',
    affinity: 72,
    totalPrescriptions: 680,
    brandPrescriptions: 85,
    barriers: ['B1', 'B4'],
    recentActivities: [
      {
        id: 'A3',
        type: 'Webinar',
        date: '2025-10-12',
        description: 'Participated in disease state webinar',
        channel: 'webinar',
      },
    ],
  },
  {
    id: 'HCP003',
    name: 'Dr. Emily Chen',
    specialty: 'Internal Medicine',
    tier: 'B',
    affinity: 58,
    totalPrescriptions: 320,
    brandPrescriptions: 45,
    barriers: ['B1', 'B3'],
    recentActivities: [],
  },
  {
    id: 'HCP004',
    name: 'Dr. Michael Roberts',
    specialty: 'Family Medicine',
    tier: 'B',
    affinity: 64,
    totalPrescriptions: 520,
    brandPrescriptions: 95,
    barriers: ['B2'],
    recentActivities: [
      {
        id: 'A4',
        type: 'Email',
        date: '2025-10-14',
        description: 'Opened clinical digest email',
        channel: 'email',
      },
    ],
  },
  {
    id: 'HCP005',
    name: 'Dr. Lisa Anderson',
    specialty: 'Endocrinology',
    tier: 'A',
    affinity: 91,
    totalPrescriptions: 590,
    brandPrescriptions: 245,
    barriers: ['B4'],
    recentActivities: [
      {
        id: 'A5',
        type: 'Congress',
        date: '2025-10-01',
        description: 'Visited booth at ADA conference',
        channel: 'congress',
      },
      {
        id: 'A6',
        type: 'Field Visit',
        date: '2025-10-15',
        description: 'Delivered starter kit and samples',
        channel: 'field_rep',
      },
    ],
  },
];

export const mockJourneys: Journey[] = [
  {
    id: 'J1',
    name: 'New Prescriber Onboarding',
    description: 'Convert HCPs with low awareness to first prescription',
    barriers: ['B1', 'B3'],
    triggers: [
      {
        id: 'T1',
        type: 'behavior',
        condition: 'No brand prescription in last 6 months',
        description: 'Identify dormant prescribers',
      },
    ],
    touchpoints: [
      {
        id: 'TP1',
        sequence: 1,
        channel: { type: 'email', name: 'Welcome Email' },
        content: 'Disease state education email',
        waitTime: '0 days',
      },
      {
        id: 'TP2',
        sequence: 2,
        channel: { type: 'field_rep', name: 'In-person Visit' },
        content: 'Clinical data discussion',
        waitTime: '7 days',
      },
      {
        id: 'TP3',
        sequence: 3,
        channel: { type: 'webinar', name: 'Expert Webinar' },
        content: 'Deep dive into efficacy data',
        waitTime: '14 days',
      },
    ],
    status: 'active',
    hcpCount: 342,
    conversionRate: 28.5,
  },
  {
    id: 'J2',
    name: 'Speaker Program Follow-up',
    description: 'Maximize engagement after speaker program attendance',
    barriers: ['B2'],
    triggers: [
      {
        id: 'T2',
        type: 'event',
        condition: 'Speaker program attendance',
        description: 'Within 7 days of speaker program',
      },
    ],
    touchpoints: [
      {
        id: 'TP4',
        sequence: 1,
        channel: { type: 'field_rep', name: 'Follow-up Call' },
        content: 'Address questions and reinforce key messages',
        waitTime: '2 days',
      },
      {
        id: 'TP5',
        sequence: 2,
        channel: { type: 'email', name: 'Study Reprint' },
        content: 'Send full study publications',
        waitTime: '5 days',
      },
    ],
    status: 'active',
    hcpCount: 89,
    conversionRate: 42.1,
  },
  {
    id: 'J3',
    name: 'Re-engagement Campaign',
    description: 'Revive lapsed prescribers',
    barriers: ['B4'],
    triggers: [
      {
        id: 'T3',
        type: 'time',
        condition: 'No activity in 90 days',
        description: 'Prescribers who stopped prescribing',
      },
    ],
    touchpoints: [
      {
        id: 'TP6',
        sequence: 1,
        channel: { type: 'digital_ad', name: 'Targeted Display' },
        content: 'New data highlights',
        waitTime: '0 days',
      },
      {
        id: 'TP7',
        sequence: 2,
        channel: { type: 'field_rep', name: 'Reconnection Visit' },
        content: 'Understand barriers and offer support',
        waitTime: '10 days',
      },
    ],
    status: 'active',
    hcpCount: 156,
    conversionRate: 18.7,
  },
];
