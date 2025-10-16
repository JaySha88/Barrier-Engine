import { cn, formatNumber, formatPercent } from '@/lib/utils';
import Card from './Card';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

export interface StatCardProps {
  title: string;
  value: number | string;
  change?: number;
  icon?: LucideIcon;
  iconColor?: string;
  format?: 'number' | 'percent' | 'currency' | 'text';
  className?: string;
}

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor = 'text-primary',
  format = 'number',
  className,
}: StatCardProps) {
  const formatValue = (val: number | string) => {
    if (typeof val === 'string') return val;
    switch (format) {
      case 'number':
        return formatNumber(val);
      case 'percent':
        return formatPercent(val);
      case 'currency':
        return `$${formatNumber(val)}`;
      default:
        return val.toString();
    }
  };

  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <Card className={cn('relative overflow-hidden', className)} hover>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-foreground-secondary mb-2">{title}</p>
          <motion.p
            className="text-3xl font-semibold text-foreground"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {formatValue(value)}
          </motion.p>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={cn('text-sm font-medium', {
                  'text-success': isPositive,
                  'text-error': isNegative,
                  'text-foreground-secondary': !isPositive && !isNegative,
                })}
              >
                {isPositive && '↑'}
                {isNegative && '↓'}
                {Math.abs(change)}%
              </span>
              <span className="text-xs text-foreground-secondary">vs last period</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('p-3 rounded-xl bg-opacity-10', iconColor)}>
            <Icon className={cn('w-6 h-6', iconColor)} />
          </div>
        )}
      </div>
    </Card>
  );
}
