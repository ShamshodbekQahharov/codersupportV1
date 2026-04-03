import React from 'react';
import { MapPin, DollarSign, Calendar, Briefcase } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Job } from '../../types';

const levelColors = {
  Junior: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  Middle: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  Senior: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
};

const formatColors = {
  Remote: 'text-emerald-600 bg-emerald-500/10',
  Office: 'text-blue-600 bg-blue-500/10',
  Hybrid: 'text-violet-600 bg-violet-500/10',
};

interface JobCardProps {
  job: Job;
  onApply?: (id: string) => void;
  className?: string;
}

export function JobCard({ job, onApply, className }: JobCardProps) {
  const daysAgo = Math.floor(
    (Date.now() - new Date(job.postedAt).getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className={cn(
      'group bg-card border border-border rounded-xl p-5 card-hover cursor-pointer hover:border-primary/40 transition-all',
      className
    )}>
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-11 h-11 rounded-xl overflow-hidden border border-border flex-shrink-0 bg-muted flex items-center justify-center">
          <img src={job.logo} alt={job.company} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors truncate">
            {job.position}
          </h3>
          <p className="text-xs text-muted-foreground">{job.company}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={cn(
            'text-xs font-medium px-2 py-0.5 rounded-full border',
            levelColors[job.level]
          )}>
            {job.level}
          </span>
          <span className={cn(
            'text-xs font-medium px-2 py-0.5 rounded-full',
            formatColors[job.format]
          )}>
            {job.format}
          </span>
        </div>
      </div>

      {/* Stack */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {job.stack.map(tech => (
          <span key={tech} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-md">
            {tech}
          </span>
        ))}
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <DollarSign size={12} />
          <span className="font-medium text-foreground">{job.salary}</span>
        </div>
        {job.location && (
          <div className="flex items-center gap-1">
            <MapPin size={12} />
            <span>{job.location}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Calendar size={12} />
          <span>{daysAgo === 0 ? 'Bugun' : `${daysAgo} kun oldin`}</span>
        </div>
      </div>

      {/* CTA */}
      <div className="flex gap-2">
        <button className="flex-1 py-2 border border-border text-xs font-medium rounded-lg hover:bg-muted transition-colors">
          Batafsil
        </button>
        <button
          onClick={() => onApply?.(job.id)}
          className="flex-1 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:opacity-90 transition-all active:scale-95"
        >
          Ariza yuborish
        </button>
      </div>
    </div>
  );
}
