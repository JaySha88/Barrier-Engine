'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Target,
  Users,
  GitBranch,
  BarChart3,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'Overview', href: '/', icon: LayoutDashboard },
  { name: 'Barriers & Plays', href: '/barriers-plays', icon: Target },
  { name: 'Barrier Inference', href: '/barrier-inference', icon: Sparkles },
  { name: 'Journey Designer', href: '/journey-designer', icon: GitBranch },
  { name: 'Analytics and Insights', href: '/analytics', icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-surface border-r border-border-light h-screen fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border-light">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Pharma Orchestration</h1>
            <p className="text-xs text-foreground-secondary">Commercial Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item, index) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className="block relative"
            >
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
                  'hover:bg-border-light',
                  {
                    'bg-primary text-white shadow-[var(--shadow-md)]': isActive,
                    'text-foreground-secondary': !isActive,
                  }
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-border-light">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white font-semibold">
            SE
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Senior Executive</p>
            <p className="text-xs text-foreground-secondary">Commercial Team</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
