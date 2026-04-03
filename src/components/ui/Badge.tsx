import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
}

const variants = {
  default: 'bg-muted text-muted-foreground',
  primary: 'bg-primary/10 text-primary border border-primary/20',
  secondary: 'bg-accent/10 text-accent border border-accent/20',
  success: 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 dark:text-emerald-400',
  warning: 'bg-amber-500/10 text-amber-600 border border-amber-500/20 dark:text-amber-400',
  danger: 'bg-red-500/10 text-red-600 border border-red-500/20 dark:text-red-400',
  ghost: 'bg-transparent border border-border text-muted-foreground',
};

export function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function DirectionBadge({ direction }: { direction: string }) {
  const colors: Record<string, string> = {
    Frontend: 'bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400',
    Backend: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
    Mobile: 'bg-purple-500/10 text-purple-600 border-purple-500/20 dark:text-purple-400',
    Data: 'bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400',
    'UI/UX': 'bg-pink-500/10 text-pink-600 border-pink-500/20 dark:text-pink-400',
    DevOps: 'bg-cyan-500/10 text-cyan-600 border-cyan-500/20 dark:text-cyan-400',
    'Data Science': 'bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400',
  };
  return (
    <span className={cn(
      'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border',
      colors[direction] ?? 'bg-muted text-muted-foreground border-border'
    )}>
      {direction}
    </span>
  );
}

export function LevelBadge({ level }: { level: string }) {
  const configs: Record<string, { color: string; label: string }> = {
    Probation: { color: 'bg-muted text-muted-foreground border-border', label: 'Probation' },
    Beginner: { color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20', label: 'Beginner' },
    Junior: { color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20', label: 'Junior' },
    Expert: { color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20', label: '⭐ Expert' },
  };
  const cfg = configs[level] ?? configs['Beginner'];
  return (
    <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border', cfg.color)}>
      {cfg.label}
    </span>
  );
}
