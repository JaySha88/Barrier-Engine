'use client';

import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { mockHCPs, mockBarriers } from '@/data/mockData';
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Search, Filter } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const barrierDistributionData = [
  { name: 'Low Awareness', value: 342, color: 'var(--warning)' },
  { name: 'Competitive Preference', value: 256, color: 'var(--error)' },
  { name: 'Limited Knowledge', value: 189, color: 'var(--accent)' },
  { name: 'Prescribing Inertia', value: 123, color: 'var(--primary)' },
];

export default function BarrierInferencePage() {
  return (
    <div className="p-8 space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">Customer-Level Barrier Inference</h1>
          <p className="text-foreground-secondary">
            AI-powered barrier identification using IQVIA data and field feedback
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="md">
            <Filter className="w-5 h-5 mr-2" />
            Configure Model
          </Button>
          <Button variant="primary" size="md">
            <Brain className="w-5 h-5 mr-2" />
            Run Inference
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="HCPs Analyzed"
          value={910}
          change={15.2}
          icon={Brain}
          iconColor="text-primary"
          format="number"
        />
        <StatCard
          title="Barriers Identified"
          value={1247}
          change={8.7}
          icon={AlertTriangle}
          iconColor="text-warning"
          format="number"
        />
        <StatCard
          title="Model Confidence"
          value={87.3}
          change={2.1}
          icon={TrendingUp}
          iconColor="text-success"
          format="percent"
        />
        <StatCard
          title="Field Validated"
          value={645}
          change={12.4}
          icon={CheckCircle}
          iconColor="text-accent"
          format="number"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Barrier Distribution */}
        <Card className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-foreground mb-6">Barrier Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={barrierDistributionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                dataKey="value"
                label
              >
                {barrierDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* HCP List with Barriers */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-secondary" />
              <input
                type="text"
                placeholder="Search HCPs..."
                className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border-light rounded-xl
                         text-foreground placeholder:text-foreground-secondary
                         focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <Button variant="outline" size="md">
              <Filter className="w-5 h-5" />
            </Button>
          </div>

          {mockHCPs.map((hcp, index) => (
            <motion.div
              key={hcp.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card hover>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-medium text-foreground mb-1">{hcp.name}</h4>
                    <p className="text-sm text-foreground-secondary">{hcp.specialty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="primary" size="sm">
                      Tier {hcp.tier}
                    </Badge>
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground">Affinity</div>
                      <div className="text-lg font-semibold text-accent">{hcp.affinity}%</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4 p-3 bg-background rounded-lg">
                  <div>
                    <div className="text-xs text-foreground-secondary">Total Rx</div>
                    <div className="text-lg font-semibold text-foreground">{hcp.totalPrescriptions}</div>
                  </div>
                  <div>
                    <div className="text-xs text-foreground-secondary">Brand Rx</div>
                    <div className="text-lg font-semibold text-primary">{hcp.brandPrescriptions}</div>
                  </div>
                  <div>
                    <div className="text-xs text-foreground-secondary">Brand Share</div>
                    <div className="text-lg font-semibold text-success">
                      {((hcp.brandPrescriptions / hcp.totalPrescriptions) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Inferred Barriers</span>
                    <Badge variant="accent" size="sm">
                      <Brain className="w-3 h-3 mr-1" />
                      AI-Powered
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {hcp.barriers.map((barrierId) => {
                      const barrier = mockBarriers.find((b) => b.id === barrierId);
                      return barrier ? (
                        <Badge
                          key={barrierId}
                          variant={
                            barrier.severity === 'critical'
                              ? 'error'
                              : barrier.severity === 'high'
                              ? 'warning'
                              : 'default'
                          }
                          size="md"
                        >
                          {barrier.name}
                        </Badge>
                      ) : null;
                    })}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
