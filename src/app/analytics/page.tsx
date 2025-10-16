'use client';

import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import {
  BarChart3,
  Download,
  Calendar,
  TrendingUp,
  Users,
  Target,
  DollarSign,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

const monthlyROIData = [
  { month: 'Apr', investment: 145000, return: 287000, roi: 98 },
  { month: 'May', investment: 152000, return: 312000, roi: 105 },
  { month: 'Jun', investment: 148000, return: 325000, roi: 120 },
  { month: 'Jul', investment: 165000, return: 385000, roi: 133 },
  { month: 'Aug', investment: 172000, return: 425000, roi: 147 },
  { month: 'Sep', investment: 168000, return: 445000, roi: 165 },
];

const channelEffectivenessData = [
  { channel: 'Field Rep', engagement: 85, conversion: 42, cost: 65 },
  { channel: 'Speaker Programs', engagement: 92, conversion: 58, cost: 45 },
  { channel: 'Email', engagement: 68, conversion: 22, cost: 15 },
  { channel: 'Webinars', engagement: 78, conversion: 35, cost: 25 },
  { channel: 'Congress', engagement: 88, conversion: 48, cost: 75 },
  { channel: 'Digital Ads', engagement: 45, conversion: 12, cost: 20 },
];

const hcpTierPerformanceData = [
  { tier: 'Tier A', hcps: 245, avgRx: 185, brandShare: 42, engagement: 88 },
  { tier: 'Tier B', hcps: 512, avgRx: 95, brandShare: 28, engagement: 72 },
  { tier: 'Tier C', hcps: 890, avgRx: 32, brandShare: 15, engagement: 54 },
];

const barrierResolutionData = [
  { name: 'Low Awareness', resolved: 78, inProgress: 15, pending: 7 },
  { name: 'Competitive Pref', resolved: 45, inProgress: 32, pending: 23 },
  { name: 'Limited Knowledge', resolved: 82, inProgress: 12, pending: 6 },
  { name: 'Prescribing Inertia', resolved: 65, inProgress: 25, pending: 10 },
];

export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">Analytics & Insights</h1>
          <p className="text-foreground-secondary">
            Comprehensive performance analytics and business intelligence
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="md">
            <Calendar className="w-5 h-5 mr-2" />
            Select Period
          </Button>
          <Button variant="primary" size="md">
            <Download className="w-5 h-5 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total ROI"
          value={165}
          change={18.2}
          icon={DollarSign}
          iconColor="text-success"
          format="percent"
        />
        <StatCard
          title="HCP Engagement"
          value={76.8}
          change={8.4}
          icon={Users}
          iconColor="text-primary"
          format="percent"
        />
        <StatCard
          title="Conversion Rate"
          value={29.7}
          change={12.1}
          icon={Target}
          iconColor="text-accent"
          format="percent"
        />
        <StatCard
          title="Brand Prescriptions"
          value={4250}
          change={24.5}
          icon={TrendingUp}
          iconColor="text-warning"
          format="number"
        />
      </div>

      {/* ROI Trend */}
      <Card>
        <h3 className="text-lg font-semibold text-foreground mb-6">6-Month ROI Trend</h3>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={monthlyROIData}>
            <defs>
              <linearGradient id="roiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--success)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--success)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
            <XAxis dataKey="month" stroke="var(--foreground-secondary)" />
            <YAxis stroke="var(--foreground-secondary)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="roi"
              stroke="var(--success)"
              fillOpacity={1}
              fill="url(#roiGradient)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Multi-Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Channel Effectiveness Radar */}
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-6">Channel Effectiveness Analysis</h3>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={channelEffectivenessData}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="channel" stroke="var(--foreground-secondary)" />
              <PolarRadiusAxis stroke="var(--foreground-secondary)" />
              <Radar
                name="Engagement"
                dataKey="engagement"
                stroke="var(--primary)"
                fill="var(--primary)"
                fillOpacity={0.3}
              />
              <Radar
                name="Conversion"
                dataKey="conversion"
                stroke="var(--accent)"
                fill="var(--accent)"
                fillOpacity={0.3}
              />
              <Legend />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        {/* HCP Tier Performance */}
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-6">HCP Tier Performance</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={hcpTierPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="tier" stroke="var(--foreground-secondary)" />
              <YAxis stroke="var(--foreground-secondary)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                }}
              />
              <Legend />
              <Bar dataKey="avgRx" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="brandShare" fill="var(--accent)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="engagement" fill="var(--success)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Barrier Resolution Progress */}
      <Card>
        <h3 className="text-lg font-semibold text-foreground mb-6">Barrier Resolution Progress</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barrierResolutionData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
            <XAxis type="number" stroke="var(--foreground-secondary)" />
            <YAxis dataKey="name" type="category" stroke="var(--foreground-secondary)" width={150} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
              }}
            />
            <Legend />
            <Bar dataKey="resolved" stackId="a" fill="var(--success)" radius={[0, 8, 8, 0]} />
            <Bar dataKey="inProgress" stackId="a" fill="var(--warning)" />
            <Bar dataKey="pending" stackId="a" fill="var(--border)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Insights Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary-light to-transparent">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-xl bg-primary text-white">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground-secondary mb-1">Top Performer</h4>
              <p className="text-lg font-semibold text-foreground mb-1">Speaker Programs</p>
              <p className="text-sm text-foreground-secondary">58% conversion rate</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-accent-light to-transparent">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-xl bg-accent text-white">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground-secondary mb-1">High Potential</h4>
              <p className="text-lg font-semibold text-foreground mb-1">Tier B HCPs</p>
              <p className="text-sm text-foreground-secondary">512 HCPs, 72% engaged</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-success-light to-transparent">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-xl bg-success text-white">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground-secondary mb-1">Best ROI</h4>
              <p className="text-lg font-semibold text-foreground mb-1">September</p>
              <p className="text-sm text-foreground-secondary">165% return on investment</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
