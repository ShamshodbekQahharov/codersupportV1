import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
  className?: string;
}

export function StarRating({ rating, count, size = 'sm', showCount = true, className }: StarRatingProps) {
  const sizeClass = size === 'sm' ? 14 : size === 'md' ? 16 : 20;
  const textSize = size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base';

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <Star size={sizeClass} className="fill-amber-400 text-amber-400" />
      <span className={cn('font-semibold text-foreground', textSize)}>{rating.toFixed(1)}</span>
      {showCount && count !== undefined && (
        <span className={cn('text-muted-foreground', textSize)}>({count.toLocaleString()})</span>
      )}
    </div>
  );
}
