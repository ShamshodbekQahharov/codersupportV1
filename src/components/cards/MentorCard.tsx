import React from 'react';
import { Users, BadgeCheck, Wifi } from 'lucide-react';
import { DirectionBadge, LevelBadge } from '../ui/Badge';
import { StarRating } from '../ui/StarRating';
import { cn } from '../../lib/utils';
import type { Mentor } from '../../types';

interface MentorCardProps {
  mentor: Mentor;
  onViewProfile?: (id: string) => void;
  onBookSlot?: (id: string) => void;
  className?: string;
}

export function MentorCard({ mentor, onViewProfile, onBookSlot, className }: MentorCardProps) {
  return (
    <div className={cn(
      'group bg-card border border-border rounded-xl p-5 card-hover cursor-pointer',
      className
    )}>
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="relative flex-shrink-0">
          <img
            src={mentor.avatar}
            alt={mentor.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-border"
          />
          {mentor.isOnline && (
            <div className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-card" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <h3 className="font-semibold text-foreground text-sm truncate">{mentor.name}</h3>
            {mentor.verified && (
              <BadgeCheck size={15} className="text-primary flex-shrink-0" />
            )}
          </div>
          <DirectionBadge direction={mentor.direction} />
        </div>
        <LevelBadge level={mentor.level} />
      </div>

      {/* Bio */}
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
        {mentor.bio}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1 mb-3">
        {mentor.skills.slice(0, 4).map(skill => (
          <span key={skill} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
            {skill}
          </span>
        ))}
        {mentor.skills.length > 4 && (
          <span className="text-xs text-muted-foreground px-1">+{mentor.skills.length - 4}</span>
        )}
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
        <StarRating rating={mentor.rating} size="sm" showCount={false} />
        <div className="flex items-center gap-1">
          <Users size={12} />
          <span>{mentor.studentsCount.toLocaleString()} o'quvchi</span>
        </div>
        {mentor.isOnline && (
          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <Wifi size={12} />
            <span>Online</span>
          </div>
        )}
      </div>

      {/* Price + CTAs */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div>
          <span className="text-xs text-muted-foreground">1 slot narxi</span>
          <p className="font-bold text-foreground text-sm">
            {(mentor.slotPrice / 1000).toFixed(0)}K so'm
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onViewProfile?.(mentor.id)}
            className="px-3 py-1.5 border border-border text-xs font-medium rounded-lg hover:bg-muted transition-colors"
          >
            Profil
          </button>
          <button
            onClick={() => onBookSlot?.(mentor.id)}
            className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:opacity-90 transition-all active:scale-95 hover:shadow-colored"
          >
            Slot bron
          </button>
        </div>
      </div>
    </div>
  );
}
