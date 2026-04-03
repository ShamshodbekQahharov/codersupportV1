import React from 'react';
import { Users, Clock, BookOpen, Bookmark } from 'lucide-react';
import { DirectionBadge } from '../ui/Badge';
import { StarRating } from '../ui/StarRating';
import { cn } from '../../lib/utils';
import type { Course } from '../../types';

interface CourseCardProps {
  course: Course;
  onBuy?: (id: string) => void;
  className?: string;
}

export function CourseCard({ course, onBuy, className }: CourseCardProps) {
  const formatPrice = (price: number) => {
    if (price === 0) return 'Bepul';
    return `${(price / 1000).toFixed(0)}K so'm`;
  };

  return (
    <div className={cn(
      'group relative bg-card border border-border rounded-xl overflow-hidden card-hover cursor-pointer',
      className
    )}>
      {/* Thumbnail */}
      <div className="relative overflow-hidden aspect-video">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {/* Direction badge */}
        <div className="absolute top-3 left-3">
          <DirectionBadge direction={course.direction} />
        </div>
        {/* Bookmark */}
        <button className="absolute top-3 right-3 p-1.5 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition-colors">
          <Bookmark size={14} />
        </button>
        {/* AI recommended */}
        {course.isFree && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              BEPUL
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {course.title}
        </h3>

        {/* Mentor */}
        <div className="flex items-center gap-2 mb-3">
          <img
            src={course.mentor.avatar}
            alt={course.mentor.name}
            className="w-5 h-5 rounded-full"
          />
          <span className="text-xs text-muted-foreground">{course.mentor.name}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen size={12} />
            <span>{course.lessonsCount} dars</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={12} />
            <span>{course.studentsCount.toLocaleString()}</span>
          </div>
        </div>

        <StarRating rating={course.rating} count={course.studentsCount} size="sm" />

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <div>
            {course.originalPrice && course.price > 0 && (
              <span className="text-xs text-muted-foreground line-through mr-1">
                {formatPrice(course.originalPrice)}
              </span>
            )}
            <span className={cn(
              'font-bold',
              course.isFree ? 'text-emerald-600 dark:text-emerald-400' : 'text-foreground'
            )}>
              {formatPrice(course.price)}
            </span>
          </div>
          <button
            onClick={() => onBuy?.(course.id)}
            className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:opacity-90 transition-all duration-200 hover:shadow-colored active:scale-95"
          >
            {course.isFree ? 'Boshlash' : 'Sotib olish'}
          </button>
        </div>
      </div>

      {/* Progress bar if enrolled */}
      {course.progress !== undefined && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-border">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${course.progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
