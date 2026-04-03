import React from 'react';
import {
  BookOpen, Users, Zap, Flame, Trophy, ChevronRight,
  TrendingUp, Clock, CheckCircle2, Lock, Play, Calendar,
  ArrowUpRight, Star, Target
} from 'lucide-react';
import { CourseCard } from '../components/cards/CourseCard';
import { MentorCard } from '../components/cards/MentorCard';
import { mockCourses, mockMentors, mockSlots, learningPathSteps, mockAchievements } from '../data/mockData';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

const stats = [
  { icon: BookOpen, label: 'Tugallangan darslar', value: '24', change: '+3 bu hafta', color: 'bg-blue-500/10 text-blue-600' },
  { icon: Zap, label: 'AI so\'rovlar', value: '128', change: '+12 bugun', color: 'bg-violet-500/10 text-violet-600' },
  { icon: Trophy, label: 'Reyting o\'rni', value: '#24', change: '↑ 8 ta yuksaldi', color: 'bg-amber-500/10 text-amber-600' },
  { icon: Flame, label: 'Kunlik seriya', value: '12 kun', change: 'Rekord: 21 kun', color: 'bg-red-500/10 text-red-600' },
];

interface StudentDashboardProps {
  onNavigate: (path: string) => void;
}

export function StudentDashboard({ onNavigate }: StudentDashboardProps) {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Xayrli tong' : hour < 17 ? 'Xayrli kun' : 'Xayrli kech';

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-accent p-6 text-white">
        <div className="relative z-10">
          <p className="text-white/70 text-sm mb-1">{greeting},</p>
          <h1 className="text-2xl font-bold mb-1">Azizbek Karimov 👋</h1>
          <p className="text-white/80 text-sm">Bugun React Hooks mavzusida slot bor. Tayyor bo'ling!</p>
          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => onNavigate('/ai')}
              className="flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-xl text-sm font-medium hover:bg-white/25 transition-colors"
            >
              <Zap size={15} />
              AI Tutor ochish
            </button>
            <button
              onClick={() => onNavigate('/my-path')}
              className="flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-xl text-sm font-medium hover:bg-white/25 transition-colors"
            >
              <Target size={15} />
              Ta'lim yo'lim
            </button>
          </div>
        </div>
        <div className="absolute right-6 top-4 text-8xl opacity-20 select-none">🚀</div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4 card-hover">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', s.color)}>
                <Icon size={20} />
              </div>
              <div className="text-2xl font-bold text-foreground mb-0.5">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">{s.change}</div>
            </div>
          );
        })}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Learning Path */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-foreground">Ta'lim Yo'lim</h2>
            <button onClick={() => onNavigate('/my-path')} className="text-xs text-primary hover:underline flex items-center gap-1">
              Batafsil <ChevronRight size={12} />
            </button>
          </div>

          {/* Progress overview */}
          <div className="mb-5">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Umumiy progress</span>
              <span className="font-semibold text-foreground">2/6 yakunlangan</span>
            </div>
            <div className="h-2 bg-muted rounded-full">
              <div className="h-full w-[33%] bg-primary rounded-full transition-all duration-1000" />
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-3">
            {learningPathSteps.map((step, idx) => (
              <div
                key={step.id}
                className={cn(
                  'flex gap-3 p-3 rounded-xl border transition-all',
                  step.status === 'completed' ? 'border-emerald-500/20 bg-emerald-500/5' :
                  step.status === 'current' ? 'border-primary/30 bg-primary/5 shadow-sm' :
                  'border-border opacity-60'
                )}
              >
                {/* Status icon */}
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm',
                  step.status === 'completed' ? 'bg-emerald-500 text-white' :
                  step.status === 'current' ? 'bg-primary text-white' :
                  'bg-muted text-muted-foreground'
                )}>
                  {step.status === 'completed' ? <CheckCircle2 size={16} /> :
                   step.status === 'current' ? <Play size={14} /> :
                   <Lock size={14} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground truncate">{step.title}</p>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className={cn(
                        'text-xs px-2 py-0.5 rounded-full font-medium',
                        step.type === 'course' ? 'bg-blue-500/10 text-blue-600' :
                        step.type === 'slot' ? 'bg-violet-500/10 text-violet-600' :
                        step.type === 'project' ? 'bg-amber-500/10 text-amber-600' :
                        'bg-emerald-500/10 text-emerald-600'
                      )}>
                        {step.type === 'course' ? 'Kurs' :
                         step.type === 'slot' ? 'Slot' :
                         step.type === 'project' ? 'Loyiha' : 'Quiz'}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock size={11} />
                        {step.estimatedTime}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{step.description}</p>
                  {step.status === 'current' && step.progress !== undefined && (
                    <div className="mt-2">
                      <div className="h-1.5 bg-muted rounded-full">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${step.progress}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Today's schedule */}
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground text-sm">Bugungi jadval</h3>
              <button className="text-xs text-primary hover:underline">Barchasi</button>
            </div>
            <div className="space-y-2.5">
              {mockSlots.slice(0, 2).map(slot => (
                <div key={slot.id} className="flex gap-2.5 p-3 bg-muted/50 rounded-xl">
                  <div className="flex flex-col items-center justify-center w-10 h-10 bg-primary/10 rounded-lg flex-shrink-0">
                    <span className="text-primary text-xs font-bold">{new Date(slot.startTime).getHours()}:00</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground line-clamp-1">{slot.topic}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <img src={slot.mentorAvatar} alt="" className="w-4 h-4 rounded-full" />
                      <span className="text-xs text-muted-foreground truncate">{slot.mentorName}</span>
                    </div>
                  </div>
                  {slot.isAIRecommended && (
                    <div className="flex-shrink-0">
                      <span className="text-[10px] bg-violet-500/10 text-violet-600 px-1.5 py-0.5 rounded-full font-medium">AI</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate('/schedule')}
              className="w-full mt-3 py-2 text-xs border border-border rounded-lg hover:bg-muted transition-colors font-medium"
            >
              Jadval boshqaruv →
            </button>
          </div>

          {/* Achievements */}
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground text-sm">Yutuqlar</h3>
              <button onClick={() => onNavigate('/achievements')} className="text-xs text-primary hover:underline">Barchasi</button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {mockAchievements.slice(0, 6).map(a => (
                <div
                  key={a.id}
                  className={cn(
                    'flex flex-col items-center gap-1 p-2 rounded-xl border text-center transition-all',
                    a.isEarned
                      ? 'border-border bg-muted/30 cursor-pointer hover:shadow-sm'
                      : 'border-border bg-muted/10 opacity-40 grayscale'
                  )}
                >
                  <span className="text-xl">{a.icon}</span>
                  <span className="text-[10px] text-muted-foreground leading-tight line-clamp-2">{a.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* XP Progress */}
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-foreground text-sm">XP Ballar</h3>
                <p className="text-xs text-muted-foreground">Keyingi darajaga: 260 XP</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-primary">1,240</div>
                <div className="text-xs text-muted-foreground">XP</div>
              </div>
            </div>
            <div className="h-2.5 bg-muted rounded-full">
              <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Daraja 8</span>
              <span>82%</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommended Courses */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-bold text-foreground">AI Tavsiya — Siz Uchun</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Bilim profilingiz asosida tanlangan</p>
          </div>
          <button onClick={() => onNavigate('/courses')} className="text-sm text-primary hover:underline flex items-center gap-1">
            Barchasi <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockCourses.slice(0, 3).map(c => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </div>

      {/* Online Mentors */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-bold text-foreground">Online Mentorlar</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Hozir mavjud mentorlar</p>
          </div>
          <button onClick={() => onNavigate('/mentors')} className="text-sm text-primary hover:underline flex items-center gap-1">
            Barchasi <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockMentors.filter(m => m.isOnline).map(m => (
            <MentorCard
              key={m.id}
              mentor={m}
              onViewProfile={() => onNavigate('/mentors')}
              onBookSlot={() => onNavigate('/mentors')}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
