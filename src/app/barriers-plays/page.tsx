'use client';

import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { mockBarriers } from '@/data/mockData';
import { Lock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BarriersPlaysPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header with Disabled State Notice */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-border-light to-transparent opacity-50 rounded-2xl" />
        <Card variant="bordered" className="relative border-2 border-dashed border-border">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-warning-light">
              <Lock className="w-6 h-6 text-warning" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-foreground mb-2">Workshop Input Module</h2>
              <p className="text-foreground-secondary mb-4">
                This module displays brand-specific barriers and plays defined through cross-functional workshops.
                The data shown below is read-only and serves as input to the analytical engines.
              </p>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-foreground-secondary" />
                <span className="text-sm text-foreground-secondary">
                  Configuration is managed by Brand Strategy team
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Brand Barriers & Plays</h1>
        <p className="text-foreground-secondary">
          Pre-defined barriers and corresponding engagement plays for this brand
        </p>
      </div>

      {/* Barriers List (Disabled/Greyed State) */}
      <div className="space-y-4">
        {mockBarriers.map((barrier, index) => (
          <motion.div
            key={barrier.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="opacity-75 cursor-not-allowed relative overflow-hidden">
              {/* Subtle overlay to indicate disabled state */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-border-light opacity-30 pointer-events-none" />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-medium text-foreground">{barrier.name}</h3>
                      <Badge
                        variant={
                          barrier.severity === 'critical'
                            ? 'error'
                            : barrier.severity === 'high'
                            ? 'warning'
                            : 'default'
                        }
                        size="sm"
                      >
                        {barrier.severity} severity
                      </Badge>
                      <Badge variant="default" size="sm">
                        {barrier.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground-secondary">{barrier.description}</p>
                  </div>
                  <Lock className="w-5 h-5 text-foreground-secondary ml-4" />
                </div>

                {/* Associated Plays */}
                <div className="mt-6 pt-6 border-t border-border-light">
                  <h4 className="text-sm font-semibold text-foreground mb-4">Associated Plays</h4>
                  <div className="space-y-3">
                    {barrier.plays.map((play) => (
                      <div
                        key={play.id}
                        className="p-4 bg-background rounded-lg border border-border-light"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-medium text-foreground">{play.name}</h5>
                          <div className="flex items-center gap-2 text-sm text-foreground-secondary">
                            <span>Impact:</span>
                            <span className="font-semibold text-success">{play.expectedImpact}%</span>
                          </div>
                        </div>
                        <p className="text-sm text-foreground-secondary mb-3">{play.description}</p>
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-foreground-secondary">Channels:</span>
                            <div className="flex gap-1">
                              {play.channels.map((channel, idx) => (
                                <Badge key={idx} variant="accent" size="sm">
                                  {channel.name}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="text-foreground-secondary">
                            Frequency: <span className="font-medium text-foreground">{play.frequency}</span>
                          </div>
                          <div className="text-foreground-secondary">
                            Duration: <span className="font-medium text-foreground">{play.duration}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
