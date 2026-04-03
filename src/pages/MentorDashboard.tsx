import React, { useState } from 'react';
import {
  BarChart3, Calendar, Users, Star, DollarSign, TrendingUp,
  Play, Clock, CheckCircle2, ChevronRight, ArrowUpRight,
  Zap, BookOpen, MoreHorizontal
} from 'lucide-react';
import { mockSlots, mockCourses } from '../data/mockData';
import { cn } from '../lib/utils';

interface MentorDashboardProps {
  onNavigate: (path: string) => void;
}

const weekDays = [
  { day: 'Du', height: 45, earned: 850000 },
  { day: 'Se', height: 65, earned: 1200000 },
  { day: 'Ch', height: 55, earned: 980000 },
  { day: 'Pa', height: 80, earned: 1550000 },
  { day: 'Ju', height: 70, earned: 1300000 },
  { day: 'Sh', height: 90, earned: 1750000 },
  { day: 'Ya', height: 30, earned: 560000 },
];

const topStudents = [
  { name: 'Azizbek K.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Azizbek', progress: 94 },
  { name: 'Sardor M.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sardor', progress: 87 },
  { name: 'Nilufar T.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nilufar', progress: 78 },
];

const mentorCourses = mockCourses.slice(0, 3).map((c, i) => ({
  ...c,
  status: i === 1 ? 'draft' : 'active',
  views: [1240, 890, 2100][i],
  enrollments: [142, 67, 312][i],
}));

const statsRow = [
  { icon: DollarSign, label: "Oylik daromad", value: "2,450,000 so'm", change: "+12%", color: "text-emerald-600", bg: "bg-emerald-500/10" },
  { icon: Users, label: "Faol o'quvchilar", value: "48 kishi", change: "+5 bu hafta", color: "text-blue-600", bg: "bg-blue-500/10" },
  { icon: Calendar, label: "Slot bronlash", value: "18 / 20", change: "90% to'lgan", color: "text-violet-600", bg: "bg-violet-500/10" },
  { icon: TrendingUp, label: "Reyting", value: "#3", change: "↑ 2 ta ko'tarildi", color: "text-amber-600", bg: "bg-amber-500/10" },
];

const analyticsItems = [
  { label: "Konversiya darajasi", value: "67%", color: "text-emerald-600" },
  { label: "O'rt. sessiya bahosi", value: "4.9 ⭐", color: "text-amber-600" },
  { label: "Qaytarish darajasi", value: "0.8%", color: "text-red-500" },
  { label: "Oylik o'sish", value: "+23%", color: "text-blue-600" },
];

export function MentorDashboard({ onNavigate }: MentorDashboardProps) {
  const [activeTab, setActiveTab] = useState<'week' | 'month'>('week');

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-accent p-6 text-white">
        <div className="relative z-10">
          <p className="text-white/70 text-sm mb-1">Xush kelibsiz,</p>
          <h1 className="text-2xl font-bold mb-0.5">Bobur Toshmatov 👨‍💻</h1>
          <p className="text-white/75 text-sm mb-4">React & Frontend Mentor · Expert darajasi</p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-xl text-sm">
              <Users size={14} />
              <span className="font-semibold">1,240</span>
              <span className="text-white/70">o'quvchi</span>
            </div>
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-xl text-sm">
              <Calendar size={14} />
              <span className="font-semibold">284</span>
              <span className="text-white/70">sessiya</span>
            </div>
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-xl text-sm">
              <Star size={14} className="fill-yellow-300 text-yellow-300" />
              <span className="font-semibold">4.9</span>
              <span className="text-white/70">reyting</span>
            </div>
          </div>
        </div>
        <div className="absolute right-6 top-4 text-8xl opacity-20 select-none">💻</div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
        {statsRow.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4 card-hover">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', s.bg)}>
                <Icon size={20} className={s.color} />
              </div>
              <div className="text-xl font-bold text-foreground mb-0.5">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
              <div className={cn("text-xs mt-1 font-medium", s.color)}>{s.change}</div>
            </div>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Today's Slots */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-bold text-foreground">Bugungi slotlar</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Rejalashtirilgan sessiyalar</p>
            </div>
            <button onClick={() => onNavigate('/mentor/slots')} className="text-xs text-primary hover:underline flex items-center gap-1">
              Barchasi <ChevronRight size={12} />
            </button>
          </div>
          <div className="space-y-3">
            {mockSlots.slice(0, 3).map(slot => {
              const pct = Math.round((slot.bookedCount / slot.maxParticipants) * 100);
              const hour = new Date(slot.startTime).getHours();
              return (
                <div key={slot.id} className="border border-border rounded-xl p-4 hover:border-primary/40 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground text-sm line-clamp-1">{slot.topic}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock size={11} />{hour}:00 ({slot.duration} daq)</span>
                        <span className="flex items-center gap-1"><BookOpen size={11} />{slot.direction}</span>
                        <span className="font-medium text-primary">{(slot.price / 1000).toFixed(0)}K so'm</span>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:opacity-90 transition-all active:scale-95 flex-shrink-0">
                      <Play size={11} fill="currentColor" /> Boshlanadi
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">
                      <Users size={11} className="inline mr-1" />{slot.bookedCount}/{slot.maxParticipants}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Revenue Chart */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground text-sm">Daromad grafigi</h3>
              <div className="flex gap-1">
                {(['week', 'month'] as const).map(t => (
                  <button key={t} onClick={() => setActiveTab(t)}
                    className={cn('text-xs px-2.5 py-1 rounded-lg font-medium transition-colors',
                      activeTab === t ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground')}>
                    {t === 'week' ? 'Hafta' : 'Oy'}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-end gap-1.5 h-20">
              {weekDays.map(d => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-sm bg-primary/20 hover:bg-primary/40 transition-colors cursor-pointer relative group"
                    style={{ height: `${d.height}%` }}>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {(d.earned / 1000).toFixed(0)}K
                    </div>
                  </div>
                  <span className="text-[9px] text-muted-foreground">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Students */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground text-sm">Top o'quvchilar</h3>
              <ArrowUpRight size={14} className="text-muted-foreground" />
            </div>
            <div className="space-y-3">
              {topStudents.map((s, i) => (
                <div key={s.name} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground w-4">{i + 1}</span>
                  <img src={s.avatar} alt={s.name} className="w-7 h-7 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground">{s.name}</p>
                    <div className="h-1 bg-muted rounded-full mt-1">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${s.progress}%` }} />
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-primary flex-shrink-0">{s.progress}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* My Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-foreground">Mening kurslarim</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Faol va qoralama kurslar</p>
          </div>
          <button onClick={() => onNavigate('/courses')} className="text-xs text-primary hover:underline flex items-center gap-1">
            Barchasi <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-2">
          {mentorCourses.map(course => (
            <div key={course.id} className="flex-shrink-0 w-72 bg-card border border-border rounded-xl overflow-hidden card-hover">
              <div className="relative aspect-video">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className={cn("absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full",
                  course.status === 'active' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white')}>
                  {course.status === 'active' ? 'FAOL' : 'QORALAMA'}
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-foreground line-clamp-2 mb-2">{course.title}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><BarChart3 size={11} />{course.views.toLocaleString()} ko'rish</span>
                  <span className="flex items-center gap-1"><Users size={11} />{course.enrollments} o'quvchi</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-7 h-7 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <h2 className="font-bold text-foreground">Analytics xulosasi</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {analyticsItems.map(a => (
            <div key={a.label} className="bg-muted/50 rounded-xl p-4 text-center">
              <div className={cn("text-2xl font-bold mb-1", a.color)}>{a.value}</div>
              <div className="text-xs text-muted-foreground">{a.label}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-end mt-4">
          <button onClick={() => onNavigate('/mentor/analytics')} className="flex items-center gap-1.5 text-xs text-primary hover:underline font-medium">
            Batafsil analitika <ArrowUpRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
