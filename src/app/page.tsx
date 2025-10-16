'use client';

import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Users, TrendingUp, Target, Zap, ArrowRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockJourneys, mockHCPs } from '@/data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const journeyPerformanceData = [
  { name: 'New Prescriber', conversion: 28.5, engagement: 76 },
  { name: 'Speaker F/U', conversion: 42.1, engagement: 89 },
  { name: 'Re-engagement', conversion: 18.7, engagement: 62 },
];

const weeklyTouchpointsData = [
  { week: 'W1', delivered: 1240, engaged: 892 },
  { week: 'W2', delivered: 1580, engaged: 1102 },
  { week: 'W3', delivered: 1820, engaged: 1365 },
  { week: 'W4', delivered: 2100, engaged: 1638 },
];

export default function HomePage() {
  const totalHCPs = mockHCPs.length;
  const activeJourneys = mockJourneys.filter(j => j.status === 'active').length;
  const avgConversion = mockJourneys.reduce((acc, j) => acc + j.conversionRate, 0) / mockJourneys.length;

  return (
    <div className="p-8 space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">Orchestration Overview</h1>
          <p className="text-foreground-secondary">Monitor and optimize your commercial engagement strategies</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="md">
            <Activity className="w-5 h-5 mr-2" />
            Export Report
          </Button>
          <Button variant="primary" size="md">
            <Target className="w-5 h-5 mr-2" />
            Create Journey
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="HCPs Engaged"
          value={totalHCPs * 234}
          change={12.5}
          icon={Users}
          iconColor="text-primary"
          format="number"
        />
        <StatCard
          title="Active Journeys"
          value={activeJourneys}
          change={8.3}
          icon={Zap}
          iconColor="text-accent"
          format="text"
        />
        <StatCard
          title="Avg Conversion Rate"
          value={avgConversion}
          change={5.2}
          icon={TrendingUp}
          iconColor="text-success"
          format="percent"
        />
        <StatCard
          title="Touchpoints Delivered"
          value={8940}
          change={18.7}
          icon={Target}
          iconColor="text-warning"
          format="number"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Journey Performance */}
        <Card className="animate-slide-in">
          <h3 className="text-lg font-semibold text-foreground mb-6">Journey Performance</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={journeyPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="name" stroke="var(--foreground-secondary)" />
              <YAxis stroke="var(--foreground-secondary)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                }}
              />
              <Bar dataKey="conversion" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="engagement" fill="var(--accent)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Weekly Touchpoints */}
        <Card className="animate-slide-in" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-lg font-semibold text-foreground mb-6">Weekly Touchpoints Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyTouchpointsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="week" stroke="var(--foreground-secondary)" />
              <YAxis stroke="var(--foreground-secondary)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                }}
              />
              <Line type="monotone" dataKey="delivered" stroke="var(--primary)" strokeWidth={3} />
              <Line type="monotone" dataKey="engaged" stroke="var(--accent)" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Active Journeys List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">Active Journeys</h2>
          <Button variant="ghost" size="sm">
            View All
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {mockJourneys.map((journey, index) => (
            <motion.div
              key={journey.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-medium text-foreground">{journey.name}</h3>
                    <Badge variant={journey.status === 'active' ? 'success' : 'default'} size="sm">
                      {journey.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-foreground-secondary mb-3">{journey.description}</p>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-foreground-secondary" />
                      <span className="text-foreground-secondary">{journey.hcpCount} HCPs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-success" />
                      <span className="text-foreground-secondary">{journey.conversionRate}% conversion</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-accent" />
                      <span className="text-foreground-secondary">{journey.touchpoints.length} touchpoints</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  View Details
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
